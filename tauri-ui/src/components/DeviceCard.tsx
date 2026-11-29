import type { MutableRefObject, PointerEvent, RefObject } from "react";
import {
  DEFAULT_LIGHT_BLUR_PX,
  LIGHT_EDGE_INSET_PCT,
  renderedKeyBoxRect,
  rgbToCss
} from "../data/keyboardLayout";
import type {
  DeviceInfo,
  EdgeLightSeg,
  EffectName,
  KeyOffset,
  LayoutKey,
  Rgb
} from "../types/cybeart";

type DeviceCardProps = {
  device: DeviceInfo;
  wireless: boolean;
  onToggleWireless: () => void;
  effect: EffectName;
  hex: string;
  isFullKeyboard: boolean;
  layoutKeys: LayoutKey[];
  keyOffsets: Record<number, KeyOffset>;
  editMode: boolean;
  activeKeyId: number | null;
  activeLayoutKey: LayoutKey | null;
  perKeyColors: Record<number, string>;
  edgeLights: EdgeLightSeg[];
  showRebindPrompt: boolean;
  stageRef: RefObject<HTMLDivElement>;
  draggedKeyRef: MutableRefObject<boolean>;
  layoutPadding: number;
  layoutOffsetX: number;
  layoutOffsetY: number;
  layoutScale: number;
  layoutScaleX: number;
  layoutScaleY: number;
  imageOffsetX: number;
  imageOffsetY: number;
  imageScaleX: number;
  imageScaleY: number;
  getPreviewColor: (k: LayoutKey) => Rgb;
  onStartPerKeyPaint: (event: PointerEvent, key: LayoutKey) => void;
  onContinuePerKeyPaint: (key: LayoutKey) => void;
  onStartKeyDrag: (event: PointerEvent, key: LayoutKey) => void;
  onSetActiveKeyId: (id: number | null) => void;
  onPaintKey: (ledIndex: number, nextHex: string) => void;
  onStartRebindFlow: (key: LayoutKey) => void;
  onOpenRebindKeyboard: () => void;
  onCloseRebindFlow: () => void;
};

export function DeviceCard({
  device,
  wireless,
  onToggleWireless,
  effect,
  hex,
  isFullKeyboard,
  layoutKeys,
  keyOffsets,
  editMode,
  activeKeyId,
  activeLayoutKey,
  perKeyColors,
  edgeLights,
  showRebindPrompt,
  stageRef,
  draggedKeyRef,
  layoutPadding,
  layoutOffsetX,
  layoutOffsetY,
  layoutScale,
  layoutScaleX,
  layoutScaleY,
  imageOffsetX,
  imageOffsetY,
  imageScaleX,
  imageScaleY,
  getPreviewColor,
  onStartPerKeyPaint,
  onContinuePerKeyPaint,
  onStartKeyDrag,
  onSetActiveKeyId,
  onPaintKey,
  onStartRebindFlow,
  onOpenRebindKeyboard,
  onCloseRebindFlow
}: DeviceCardProps) {
  return (
    <section className="card device-card-panel">
      <div className="device-card-header">
        <div className="device-title-group">
          <h1 className="device-title">Nighthawk 75</h1>
          <div className="device-icon-row">
            <span className="device-mini-icon" title="Battery">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="7" width="12" height="14" rx="2" />
                <line x1="10" y1="3" x2="14" y2="3" />
                <line x1="9" y1="11" x2="15" y2="11" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
            </span>

            <button
              type="button"
              className={`device-mini-btn ${!wireless ? "active" : ""}`}
              onClick={() => wireless && onToggleWireless()}
              title="USB Mode"
              aria-label="USB connection"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v15" />
                <path d="M9 5l3-3 3 3" />
                <path d="M6 12v-2a1 1 0 0 1 1-1h2" />
                <path d="M18 11v-1a1 1 0 0 0-1-1h-2" />
                <circle cx="12" cy="19" r="2" />
              </svg>
            </button>

            <button
              type="button"
              className={`device-mini-btn ${wireless ? "active" : ""}`}
              onClick={onToggleWireless}
              title={wireless ? "Switch to USB" : "Switch to Wireless"}
              aria-label="Toggle wireless mode"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                <line x1="12" y1="20" x2="12.01" y2="20" />
              </svg>
            </button>

            <span className="status-dot-mini" />
          </div>
        </div>

        <div className="connection-pill">
          <span className="connection-dot" />
          <span>{wireless ? "Connected · Wireless" : "Connected · USB"}</span>
        </div>
      </div>

      <div className="device-preview-wrap">
        <div
          className="keyboard-stage"
          ref={stageRef}
          style={{ aspectRatio: device.aspectRatio }}
        >
          <div
            className="keyboard-grid"
            style={{
              top: `${layoutPadding}%`,
              right: `${layoutPadding}%`,
              bottom: `${layoutPadding}%`,
              left: `${layoutPadding}%`,
              transform: `translate(${layoutOffsetX}%, ${layoutOffsetY}%) scale(${layoutScale / 100}) scaleX(${layoutScaleX / 100}) scaleY(${layoutScaleY / 100})`,
              transformOrigin: "top left"
            }}
          >
            <div
              className="keyboard-light-layer"
              style={{
                maskImage: `url(${device.lightingMask})`,
                maskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskImage: `url(${device.lightingMask})`,
                WebkitMaskSize: "100% 100%",
                WebkitMaskRepeat: "no-repeat"
              }}
            >
              {edgeLights.map((seg, i) => {
                const clampedLeft = Math.max(LIGHT_EDGE_INSET_PCT, seg.x);
                const clampedTop = Math.max(LIGHT_EDGE_INSET_PCT, seg.y);
                const clampedW = Math.max(0, Math.min(seg.w, 100 - LIGHT_EDGE_INSET_PCT - clampedLeft));
                const clampedH = Math.max(0, Math.min(seg.h, 100 - LIGHT_EDGE_INSET_PCT - clampedTop));
                return (
                  <div
                    key={`gap-light-${i}`}
                    className="key-light absolute-key gap-light"
                    style={{
                      left: `${clampedLeft}%`,
                      top: `${clampedTop}%`,
                      width: `${clampedW}%`,
                      height: `${clampedH}%`,
                      background: rgbToCss(seg.color, 0.78),
                      boxShadow: `0 0 20px ${rgbToCss(seg.color, 0.9)}`,
                      filter: `blur(${DEFAULT_LIGHT_BLUR_PX}px) saturate(1.2)`
                    }}
                  />
                );
              })}
            </div>

            <div
              className="keyboard-key-layer"
              onContextMenu={(event) => {
                if (effect === "PerKeyRgb") event.preventDefault();
              }}
            >
              {layoutKeys.map((k) => {
                const rect = renderedKeyBoxRect(k, keyOffsets);
                const previewColor = getPreviewColor(k);
                return (
                  <div
                    key={`${k.ledIndex}-${k.name}`}
                    className={`key absolute-key ${k.name === "Esc" && effect !== "PerKeyRgb" ? "red" : ""}`}
                    style={{
                      left: `${rect.left}%`,
                      top: `${rect.top}%`,
                      width: `${rect.right - rect.left}%`,
                      height: `${rect.bottom - rect.top}%`,
                      cursor: editMode ? "grab" : effect === "PerKeyRgb" ? "pointer" : "default",
                      outline: activeKeyId === k.ledIndex ? "1px solid #C1121F" : undefined,
                      background: effect === "PerKeyRgb" ? rgbToCss(previewColor, 0.22) : undefined,
                      boxShadow: effect === "PerKeyRgb" ? `inset 0 0 0 1px ${rgbToCss(previewColor, 0.35)}` : undefined
                    }}
                    onPointerDown={(e) => {
                      if (effect === "PerKeyRgb") {
                        onStartPerKeyPaint(e, k);
                        return;
                      }
                      onStartKeyDrag(e, k);
                    }}
                    onPointerEnter={() => onContinuePerKeyPaint(k)}
                    onClick={() => {
                      if (editMode) {
                        if (draggedKeyRef.current) {
                          draggedKeyRef.current = false;
                          return;
                        }
                        onSetActiveKeyId(k.ledIndex);
                        return;
                      }
                      onSetActiveKeyId(k.ledIndex);
                      if (effect === "PerKeyRgb") {
                        onPaintKey(k.ledIndex, perKeyColors[k.ledIndex] ?? hex);
                        return;
                      }
                      onStartRebindFlow(k);
                    }}
                  >
                    {!isFullKeyboard && k.name}
                  </div>
                );
              })}
            </div>

            {showRebindPrompt && activeLayoutKey && effect !== "PerKeyRgb" && (() => {
              const rect = renderedKeyBoxRect(activeLayoutKey, keyOffsets);
              const popupLeft = Math.min(82, Math.max(2, rect.left + (rect.right - rect.left) / 2));
              const popupTop = Math.max(1.5, rect.top - 11.5);
              return (
                <div
                  className="key-rebind-popover"
                  style={{
                    left: `${popupLeft}%`,
                    top: `${popupTop}%`
                  }}
                >
                  <div className="key-rebind-title">Rebind key?</div>
                  <div className="key-rebind-actions">
                    <button type="button" onClick={onOpenRebindKeyboard}>Rebind</button>
                    <button type="button" className="ghost-button" onClick={onCloseRebindFlow}>Cancel</button>
                  </div>
                </div>
              );
            })()}
          </div>

          <img
            src={device.image}
            className="keyboard-overlay-image"
            style={{
              transform: `translate(${imageOffsetX}%, ${imageOffsetY}%) scaleX(${imageScaleX / 100}) scaleY(${imageScaleY / 100})`
            }}
            alt={`${device.name} lighting preview`}
          />
        </div>
      </div>

      <div className="device-card-actions">
        <button type="button" className="square-icon-btn" aria-label="Brightness preset">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        </button>
        <button type="button" className="square-icon-btn" aria-label="Device sliders">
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
