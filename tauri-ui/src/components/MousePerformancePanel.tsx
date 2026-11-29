import { useState } from "react";

const DPI_STAGES = [400, 800, 1600, 3200] as const;
const POLLING_RATES = [125, 500, 1000] as const;

export function MousePerformancePanel() {
  const [dpi, setDpi] = useState<number>(1600);
  const [pollingRate, setPollingRate] = useState<number>(1000);
  const [mouseStatus, setMouseStatus] = useState<string>("");

  const dpiPct = ((dpi - 400) / (3200 - 400)) * 100;

  return (
    <section className="card lighting-card">
      <h2 className="card-heading">Performance</h2>

      <div className="lighting-section">
        <div className="section-label">DPI Stage</div>
        <div className="effect-chips">
          {DPI_STAGES.map((stage) => (
            <button
              key={stage}
              type="button"
              className={`effect-chip ${dpi === stage ? "active" : ""}`}
              onClick={() => setDpi(stage)}
            >
              <span>{stage}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="slider-group">
        <div className="slider-label">DPI</div>
        <div className="slider-row">
          <input
            type="range"
            className="red-slider"
            min={400}
            max={3200}
            step={100}
            value={dpi}
            style={{ "--slider-pct": `${dpiPct}%` } as React.CSSProperties}
            onChange={(e) => setDpi(Number(e.target.value))}
          />
          <span className="slider-value">{dpi}</span>
        </div>
      </div>

      <div className="lighting-section">
        <div className="section-label">Polling Rate</div>
        <div className="effect-chips">
          {POLLING_RATES.map((rate) => (
            <button
              key={rate}
              type="button"
              className={`effect-chip ${pollingRate === rate ? "active" : ""}`}
              onClick={() => setPollingRate(rate)}
            >
              <span>{rate} Hz</span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="apply-button"
        onClick={() => setMouseStatus(`Mouse UI: ${dpi} DPI · ${pollingRate} Hz`)}
      >
        Apply to mouse
      </button>

      {mouseStatus && <div className="lighting-status">{mouseStatus}</div>}
    </section>
  );
}
