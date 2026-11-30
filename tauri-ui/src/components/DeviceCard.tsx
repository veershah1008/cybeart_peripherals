import { ChevronRight } from "lucide-react";
import type { MutableRefObject, PointerEvent, RefObject } from "react";
import keyboardHoverBg from "../assets/keyboard-hover-bg.jpg";
import SlingButton from "./ui/SlingButton";
import TiltedCard from "./ui/TiltedCard";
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
  onSwitchToMouse: () => void;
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
  onSwitchToMouse,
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
      faceClassName="studio-card studio-device-card"
    >
      <div
        className="studio-device-hover-bg"
        style={{ backgroundImage: `url(${keyboardHoverBg})` }}
        aria-hidden="true"
      />
      <div className="studio-device-top">
        <h1 className="studio-hero-title">
          NIGHTHAWK
          <br />
          75
        </h1>

        <button
          type="button"
          className="studio-connection-chip"
          onClick={onToggleWireless}
          title="Toggle USB / Wireless"
        >
          <span className="connection-dot" />
          <span>{wireless ? "WIRELESS" : "USB"}</span>
        </button>
      </div>

      <div className="studio-keyboard-wrap">
        <div
          className="keyboard-stage studio-keyboard-tilted"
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

      <div className="studio-device-bottom">
        <div className="studio-device-sub">
          MECHANICAL
          <br />
          KEYBOARD
        </div>
      </div>

      <div className="notch-bottom-left">
        <SlingButton
          onSend={onSwitchToMouse}
          padColor="#E4E4E6"
          iconColor="#080808"
          accentColor="#C1121F"
          wellColor="#1A1A1D"
          bandColor="#5A5B60"
          size={40}
          strokeWidth={2.5}
          armAt={34}
          maxPull={110}
          particles={10}
          ariaLabel="Switch to Artemis Mouse"
        >
          <ChevronRight size={18} strokeWidth={2.5} />
        </SlingButton>
      </div>
    </TiltedCard>
  );
}
