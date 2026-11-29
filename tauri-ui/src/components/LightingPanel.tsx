import { useState } from "react";
import { effectLabel, type EffectName } from "../types/cybeart";

type LightingPanelProps = {
  effect: EffectName;
  onChangeEffect: (next: EffectName) => void;
  hex: string;
  onChangeHex: (next: string) => void;
  selectedPerKeyHex: string;
  activeKeyId: number | null;
  onApplyColorToSelectedKey: (nextHex: string) => void;
  onFillAllKeys: (nextHex: string) => void;
  onClearPerKeyColors: () => void;
  brightness: number;
  onChangeBrightness: (next: number) => void;
  speed: number;
  onChangeSpeed: (next: number) => void;
  randomColor: boolean;
  onChangeRandomColor: (next: boolean) => void;
  onApplyEffect: () => void;
  onApplyPreset: (preset: "gaming" | "rainbow") => void;
  status: string;
};

const PRIMARY_CHIPS: Array<{ id: EffectName; label: string; icon: "sun" | "wave" | "spectrum" | "sine" | "grid" }> = [
  { id: "Static", label: "Static", icon: "sun" },
  { id: "Breathing", label: "Breathing", icon: "wave" },
  { id: "Spectrum", label: "Spectrum", icon: "spectrum" },
  { id: "SineWave", label: "Wave", icon: "sine" },
  { id: "PerKeyRgb", label: "Per-key", icon: "grid" }
];

const EXTRA_EFFECTS: EffectName[] = [
  "Raindrops",
  "Ripple",
  "Twinkle",
  "Reaction",
  "Rotating",
  "Waterfall",
  "FlashAway",
  "Off"
];

const COLOR_SWATCHES = ["#ff3b4e", "#8b3dff", "#00d4ff", "#ffffff"];

function EffectIcon({ kind }: { kind: "sun" | "wave" | "spectrum" | "sine" | "grid" }) {
  switch (kind) {
    case "sun":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case "wave":
    case "sine":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12c2.5-4 5.5-4 8 0s5.5 4 8 0 4-4 4-4" />
        </svg>
      );
    case "spectrum":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <line x1="4" y1="10" x2="4" y2="14" />
          <line x1="8" y1="7" x2="8" y2="17" />
          <line x1="12" y1="4" x2="12" y2="20" />
          <line x1="16" y1="7" x2="16" y2="17" />
          <line x1="20" y1="10" x2="20" y2="14" />
        </svg>
      );
    case "grid":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="6" height="6" rx="1" />
          <rect x="14" y="4" width="6" height="6" rx="1" />
          <rect x="4" y="14" width="6" height="6" rx="1" />
          <rect x="14" y="14" width="6" height="6" rx="1" />
        </svg>
      );
  }
}

export function LightingPanel({
  effect,
  onChangeEffect,
  hex,
  onChangeHex,
  selectedPerKeyHex,
  activeKeyId,
  onApplyColorToSelectedKey,
  onFillAllKeys,
  onClearPerKeyColors,
  brightness,
  onChangeBrightness,
  speed,
  onChangeSpeed,
  randomColor,
  onChangeRandomColor,
  onApplyEffect,
  onApplyPreset,
  status
}: LightingPanelProps) {
  const [showMore, setShowMore] = useState(false);

  const brightnessPct = brightness * 25;
  const speedPct = speed * 25;
  const normalizedHex = hex.toLowerCase();

  return (
    <section className="card lighting-card">
      <h2 className="card-heading">Lighting</h2>

      <div className="effect-chips">
        {PRIMARY_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className={`effect-chip ${effect === chip.id ? "active" : ""}`}
            onClick={() => onChangeEffect(chip.id)}
          >
            <EffectIcon kind={chip.icon} />
            <span>{chip.label}</span>
          </button>
        ))}

        <button
          type="button"
          className={`effect-chip ${showMore || EXTRA_EFFECTS.includes(effect) ? "active-outline" : ""}`}
          onClick={() => setShowMore((prev) => !prev)}
        >
          <span>More</span>
        </button>
      </div>

      {showMore && (
        <div className="more-effects-panel">
          <div className="effect-chips">
            {EXTRA_EFFECTS.map((item) => (
              <button
                key={item}
                type="button"
                className={`effect-chip ${effect === item ? "active" : ""}`}
                onClick={() => onChangeEffect(item)}
              >
                <span>{effectLabel(item)}</span>
              </button>
            ))}
          </div>

          <div className="more-extras-row">
            <label className="rainbow-toggle">
              <input
                type="checkbox"
                checked={randomColor}
                onChange={(e) => onChangeRandomColor(e.target.checked)}
              />
              <span>Rainbow RGB mode</span>
            </label>

            <div className="preset-actions">
              <button type="button" className="preset-chip" onClick={() => onApplyPreset("gaming")}>
                Gaming Preset
              </button>
              <button type="button" className="preset-chip" onClick={() => onApplyPreset("rainbow")}>
                Rainbow Preset
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="lighting-section">
        <div className="section-label">Color</div>
        <div className="color-swatches-row">
          {COLOR_SWATCHES.map((swatch) => {
            const isSelected = normalizedHex === swatch.toLowerCase();
            return (
              <button
                key={swatch}
                type="button"
                className={`color-swatch ${isSelected ? "active" : ""}`}
                style={{ backgroundColor: swatch }}
                onClick={() => onChangeHex(swatch)}
                aria-label={`Select color ${swatch}`}
              />
            );
          })}

          <label className="custom-color-swatch" title="Custom color">
            <input
              type="color"
              value={hex}
              onChange={(e) => onChangeHex(e.target.value)}
              aria-label="Custom color picker"
            />
          </label>
        </div>
      </div>

      {effect === "PerKeyRgb" && (
        <div className="per-key-toolbar">
          <label className="per-key-selected">
            <span>Selected Key</span>
            <input
              type="color"
              value={selectedPerKeyHex}
              onChange={(e) => onApplyColorToSelectedKey(e.target.value)}
              disabled={activeKeyId === null}
            />
          </label>
          <button type="button" className="preset-chip" onClick={() => onFillAllKeys(hex)}>
            Fill All Keys
          </button>
          <button type="button" className="preset-chip" onClick={onClearPerKeyColors}>
            Clear
          </button>
        </div>
      )}

      <div className="slider-group">
        <div className="slider-label">Brightness</div>
        <div className="slider-row">
          <input
            type="range"
            className="red-slider"
            min={0}
            max={4}
            step={1}
            value={brightness}
            style={{ "--slider-pct": `${brightnessPct}%` } as React.CSSProperties}
            onChange={(e) => onChangeBrightness(Number(e.target.value))}
          />
          <span className="slider-value">{brightnessPct}%</span>
        </div>
      </div>

      <div className="slider-group">
        <div className="slider-label">Speed</div>
        <div className="slider-row">
          <input
            type="range"
            className="red-slider"
            min={0}
            max={4}
            step={1}
            value={speed}
            style={{ "--slider-pct": `${speedPct}%` } as React.CSSProperties}
            onChange={(e) => onChangeSpeed(Number(e.target.value))}
          />
          <span className="slider-value">{speedPct}%</span>
        </div>
      </div>

      <button type="button" className="apply-button" onClick={onApplyEffect}>
        Apply to keyboard
      </button>

      {status && <div className="lighting-status">{status}</div>}
    </section>
  );
}
