import { useState } from "react";
import { effectLabel, type EffectName } from "../types/cybeart";
import TiltedCard from "./ui/TiltedCard";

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

const PRIMARY_CHIPS: Array<{ id: EffectName; label: string }> = [
  { id: "Static", label: "STATIC" },
  { id: "Breathing", label: "BREATHING" },
  { id: "Spectrum", label: "SPECTRUM" },
  { id: "SineWave", label: "WAVE" },
  { id: "PerKeyRgb", label: "PER-KEY" }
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

const COLOR_SWATCHES = ["#C1121F", "#7E5BEF", "#2CD4FF"];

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
        <div className="studio-kicker">KEYBOARD</div>
        <h2 className="studio-section-title">LIGHTING</h2>

        <div className="studio-chips-row">
          {PRIMARY_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className={`studio-chip ${effect === chip.id ? "active" : ""}`}
              onClick={() => onChangeEffect(chip.id)}
            >
              {chip.label}
            </button>
          ))}
          <button
            type="button"
            className={`studio-chip studio-chip-more ${showMore || EXTRA_EFFECTS.includes(effect) ? "active" : ""}`}
            onClick={() => setShowMore((prev) => !prev)}
            title="More effects"
          >
            +
          </button>
        </div>

        {showMore && (
          <div className="studio-more-panel">
            <div className="studio-chips-row">
              {EXTRA_EFFECTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`studio-chip ${effect === item ? "active" : ""}`}
                  onClick={() => onChangeEffect(item)}
                >
                  {effectLabel(item).toUpperCase()}
                </button>
              ))}
            </div>

            <div className="studio-more-extras">
              <label className="studio-checkbox-label">
                <input
                  type="checkbox"
                  checked={randomColor}
                  onChange={(e) => onChangeRandomColor(e.target.checked)}
                />
                <span>RAINBOW MODE</span>
              </label>

              <div className="studio-preset-row">
                <button type="button" className="studio-chip" onClick={() => onApplyPreset("gaming")}>
                  GAMING PRESET
                </button>
                <button type="button" className="studio-chip" onClick={() => onApplyPreset("rainbow")}>
                  RAINBOW PRESET
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="studio-field-group">
          <div className="studio-field-label">COLOR</div>
          <div className="studio-swatches-row">
            {COLOR_SWATCHES.map((swatch) => {
              const isSelected = normalizedHex === swatch.toLowerCase();
              return (
                <button
                  key={swatch}
                  type="button"
                  className={`studio-swatch ${isSelected ? "selected" : ""}`}
                  style={{ backgroundColor: swatch }}
                  onClick={() => onChangeHex(swatch)}
                  aria-label={`Select color ${swatch}`}
                />
              );
            })}

            <label
              className={`studio-swatch studio-swatch-custom ${!COLOR_SWATCHES.some((s) => s.toLowerCase() === normalizedHex) ? "selected" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0) 68%), conic-gradient(from 90deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)"
              }}
              title="Custom color"
            >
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
          <div className="studio-per-key-bar">
            <label className="studio-per-key-picker">
              <span>KEY COLOR</span>
              <input
                type="color"
                value={selectedPerKeyHex}
                onChange={(e) => onApplyColorToSelectedKey(e.target.value)}
                disabled={activeKeyId === null}
              />
            </label>
            <button type="button" className="studio-chip" onClick={() => onFillAllKeys(hex)}>
              FILL ALL
            </button>
            <button type="button" className="studio-chip" onClick={onClearPerKeyColors}>
              CLEAR
            </button>
          </div>
        )}

        <div className="studio-slider-group">
          <div className="studio-slider-header">
            <span className="studio-field-label">BRIGHTNESS</span>
            <span className="studio-slider-pct">{brightnessPct}%</span>
          </div>
          <input
            type="range"
            className="studio-slider"
            min={0}
            max={4}
            step={1}
            value={brightness}
            style={{ "--slider-pct": `${brightnessPct}%` } as React.CSSProperties}
            onChange={(e) => onChangeBrightness(Number(e.target.value))}
          />
        </div>

        <div className="studio-slider-group">
          <div className="studio-slider-header">
            <span className="studio-field-label">SPEED</span>
            <span className="studio-slider-pct">{speedPct}%</span>
          </div>
          <input
            type="range"
            className="studio-slider"
            min={0}
            max={4}
            step={1}
            value={speed}
            style={{ "--slider-pct": `${speedPct}%` } as React.CSSProperties}
            onChange={(e) => onChangeSpeed(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="studio-lighting-footer">
        <button type="button" className="studio-apply-btn" onClick={onApplyEffect}>
          APPLY TO KEYBOARD
        </button>
        {status && <div className="studio-status-line">{status}</div>}
      </div>
    </TiltedCard>
  );
}
