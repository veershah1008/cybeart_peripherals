import { useState } from "react";
import TiltedCard from "./ui/TiltedCard";

const DPI_STAGES = [400, 800, 1600, 3200] as const;
const POLLING_RATES = [125, 500, 1000] as const;

export function MousePerformancePanel() {
  const [dpi, setDpi] = useState<number>(1600);
  const [pollingRate, setPollingRate] = useState<number>(1000);
  const [mouseStatus, setMouseStatus] = useState<string>("");

  const dpiPct = ((dpi - 400) / (3200 - 400)) * 100;

  return (
    <TiltedCard
      containerWidth="100%"
      containerHeight="100%"
      imageWidth="100%"
      imageHeight="100%"
      radius={24}
      perspective={1400}
      rotateAmplitude={4}
      scaleOnHover={1.008}
      glare={0.18}
      shadow={0.25}
      showTooltip={false}
      intro={false}
      faceClassName="studio-card studio-lighting-card"
    >
      <div className="studio-lighting-top">
        <div className="studio-kicker">MOUSE</div>
        <h2 className="studio-section-title">PERFORMANCE</h2>

        <div className="studio-field-group">
          <div className="studio-field-label">DPI STAGE</div>
          <div className="studio-chips-row">
            {DPI_STAGES.map((stage) => (
              <button
                key={stage}
                type="button"
                className={`studio-chip ${dpi === stage ? "active" : ""}`}
                onClick={() => setDpi(stage)}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-slider-group">
          <div className="studio-slider-header">
            <span className="studio-field-label">DPI</span>
            <span className="studio-slider-pct">{dpi}</span>
          </div>
          <input
            type="range"
            className="studio-slider"
            min={400}
            max={3200}
            step={100}
            value={dpi}
            style={{ "--slider-pct": `${dpiPct}%` } as React.CSSProperties}
            onChange={(e) => setDpi(Number(e.target.value))}
          />
        </div>

        <div className="studio-field-group">
          <div className="studio-field-label">POLLING RATE</div>
          <div className="studio-chips-row">
            {POLLING_RATES.map((rate) => (
              <button
                key={rate}
                type="button"
                className={`studio-chip ${pollingRate === rate ? "active" : ""}`}
                onClick={() => setPollingRate(rate)}
              >
                {rate} HZ
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="studio-lighting-footer">
        <button
          type="button"
          className="studio-apply-btn"
          onClick={() => setMouseStatus(`Applied ${dpi} DPI · ${pollingRate} Hz (UI preview)`)}
        >
          APPLY TO MOUSE
        </button>
        {mouseStatus && <div className="studio-status-line">{mouseStatus}</div>}
      </div>
    </TiltedCard>
  );
}
