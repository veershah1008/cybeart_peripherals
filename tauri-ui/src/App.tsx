import { invoke } from "@tauri-apps/api/tauri";
import { checkUpdate, installUpdate } from "@tauri-apps/api/updater";
import { open as openExternal } from "@tauri-apps/api/shell";
import { PlusCircle, Radar, SlidersHorizontal } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CircleMenu } from "./components/ui/circle-menu";
import keyboardDeviceImage from "./assets/keyboard-batman-transparent.png";
import keyboardGapMask from "./assets/keyboard-gap-mask.png";
import fullKeyboardDeviceImage from "./assets/nighthawk-full-transparent.png";
import fullKeyboardGapMask from "./assets/nighthawk-full-gap-mask.png";
import { DeviceCard } from "./components/DeviceCard";
import { LightingPanel } from "./components/LightingPanel";
import { MacrosCard } from "./components/MacrosCard";
import { MouseDeviceCard } from "./components/MouseDeviceCard";
import { MousePerformancePanel } from "./components/MousePerformancePanel";
import { ProfileCard } from "./components/ProfileCard";
import { RebindDrawer } from "./components/RebindDrawer";
import { TopBar, type DeviceTab, type NavTab } from "./components/TopBar";
import {
  buildEdgeLightSegments,
  DEFAULT_EDGE_LAYOUT_SCALE_X,
  DEFAULT_LIGHT_THICKNESS_RATIO,
  EDGE_LAYOUT_SCALE_Y,
  FULL_EDGE_LAYOUT_SCALE_X,
  FULL_EDGE_LAYOUT_SCALE_Y,
  FULL_KEYBOARD_LAYOUT,
  FULL_LIGHT_THICKNESS_RATIO,
  hash01,
  hexToRgb,
  hsvToRgb,
  mulRgb,
  normalizeHex
} from "./data/keyboardLayout";
import type {
  DeviceId,
  DeviceInfo,
  EffectName,
  KeyOffset,
  KeyRemapMap,
  LayoutKey,
  PerKeyColor,
  Rgb
} from "./types/cybeart";

function App() {
  const [activeNav, setActiveNav] = useState<NavTab>("home");
  const [activeDeviceTab, setActiveDeviceTab] = useState<DeviceTab>("keyboard");
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [effect, setEffect] = useState<EffectName>("Spectrum");
  const [selectedDeviceId] = useState<DeviceId>("nighthawk75");
  const [hex, setHex] = useState("#ff3b4e");
  const [brightness, setBrightness] = useState(4);
  const [speed, setSpeed] = useState(2);
  const [wireless, setWireless] = useState(false);
  const [randomColor, setRandomColor] = useState(false);

  const isFullKeyboard = selectedDeviceId === "nighthawk-full";
  const layoutOffsetX = isFullKeyboard ? 0 : -0.1;
  const layoutOffsetY = isFullKeyboard ? 0 : 0.85;
  const layoutScale = isFullKeyboard ? 100 : 93.8;
  const layoutScaleX = 100;
  const layoutScaleY = 100;
  const layoutPadding = isFullKeyboard ? 0 : 0.6;
  const imageOffsetX = 0;
  const imageOffsetY = 0;
  const imageScaleX = isFullKeyboard ? 100 : 94.6;
  const imageScaleY = isFullKeyboard ? 100 : 94.6;

  const [layoutKeys, setLayoutKeys] = useState<LayoutKey[]>([]);
  const editMode = false;
  const [activeKeyId, setActiveKeyId] = useState<number | null>(null);
  const [keyOffsets, setKeyOffsets] = useState<Record<number, KeyOffset>>({});
  const [previewT, setPreviewT] = useState(0);
  const lightWidthScale = isFullKeyboard ? FULL_EDGE_LAYOUT_SCALE_X : DEFAULT_EDGE_LAYOUT_SCALE_X;
  const lightHeightScale = isFullKeyboard ? FULL_EDGE_LAYOUT_SCALE_Y : EDGE_LAYOUT_SCALE_Y;
  const lightThicknessRatio = isFullKeyboard ? FULL_LIGHT_THICKNESS_RATIO : DEFAULT_LIGHT_THICKNESS_RATIO;

  const [status, setStatus] = useState("");
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggedKeyRef = useRef(false);
  const perKeyPaintModeRef = useRef<"paint" | "erase" | null>(null);

  const [perKeyColors, setPerKeyColors] = useState<Record<number, string>>({});
  const [remapBindings, setRemapBindings] = useState<KeyRemapMap>({});
  const [showRebindPrompt, setShowRebindPrompt] = useState(false);
  const [showRebindKeyboard, setShowRebindKeyboard] = useState(false);
  const [rebindTargetKeyId, setRebindTargetKeyId] = useState<number | null>(null);

  const devices = useMemo(
    (): DeviceInfo[] => [
      {
        id: "nighthawk75",
        name: "Nighthawk 75",
        description: "The Batman edition mechanical keyboard",
        image: keyboardDeviceImage,
        lightingMask: keyboardGapMask,
        aspectRatio: "650 / 265",
        connection: wireless ? "Connected · Wireless" : "Connected · USB",
        status: "Online"
      },
      {
        id: "nighthawk-full",
        name: "Nighthawk Full",
        description: "Full-size mechanical keyboard with a dedicated lighting preview.",
        image: fullKeyboardDeviceImage,
        lightingMask: fullKeyboardGapMask,
        aspectRatio: "656 / 236",
        large: true,
        connection: wireless ? "Connected · Wireless" : "Connected · USB",
        status: "Online"
      }
    ],
    [wireless]
  );

  const selectedDevice = devices.find((device) => device.id === selectedDeviceId) ?? devices[0];

  const handleMinimize = useCallback(async () => {
    try {
      await invoke("minimize_window");
    } catch (e) {
      console.error("Minimize failed:", e);
    }
  }, []);

  const handleMaximize = useCallback(async () => {
    try {
      await invoke("maximize_window");
    } catch (e) {
      console.error("Maximize failed:", e);
    }
  }, []);

  const handleClose = useCallback(async () => {
    try {
      await invoke("close_window");
    } catch (e) {
      console.error("Close failed:", e);
    }
  }, []);

  const handleShopNow = useCallback(async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    try {
      await openExternal("https://cybeart.com");
    } catch (error) {
      console.error("Could not open Cybeart website:", error);
    }
  }, []);

  useEffect(() => {
    setActiveKeyId(null);
    setKeyOffsets({});
    setShowRebindPrompt(false);
    setShowRebindKeyboard(false);
    setRebindTargetKeyId(null);

    if (selectedDeviceId === "nighthawk-full") {
      setLayoutKeys(FULL_KEYBOARD_LAYOUT);
      return;
    }

    invoke<LayoutKey[]>("get_layout_keys")
      .then(setLayoutKeys)
      .catch((e) => setStatus(`Layout error: ${String(e)}`));
  }, [selectedDeviceId]);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setPreviewT((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (layoutKeys.length === 0) return;
    setPerKeyColors((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const key of layoutKeys) {
        if (!next[key.ledIndex]) {
          next[key.ledIndex] = normalizeHex(hex);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [layoutKeys, hex]);

  const applyEffect = async () => {
    try {
      if (effect === "PerKeyRgb") {
        const keyColors: PerKeyColor[] = layoutKeys.map((key) => ({
          ledIndex: key.ledIndex,
          hexColor: normalizeHex(perKeyColors[key.ledIndex] ?? hex)
        }));
        await invoke("apply_per_key_rgb", {
          keyColors,
          wireless
        });
        setStatus("Applied Per Key RGB");
        return;
      }
      await invoke("apply_effect", {
        effect,
        hexColor: hex,
        brightness,
        speed,
        wireless,
        randomColor
      });
      setStatus(`Applied ${effect}`);
    } catch (e) {
      setStatus(`Error: ${String(e)}`);
    }
  };

  const applyPreset = async (preset: "gaming" | "rainbow") => {
    try {
      await invoke("apply_preset", { preset, wireless });
      setStatus(`Applied ${preset} preset`);
    } catch (e) {
      setStatus(`Error: ${String(e)}`);
    }
  };

  const checkForUpdates = async () => {
    setStatus("Checking for updates...");
    try {
      const { shouldUpdate, manifest } = await checkUpdate();
      if (!shouldUpdate) {
        setStatus("You're up to date.");
        return;
      }
      const nextVersion = manifest?.version ? ` ${manifest.version}` : "";
      setStatus(`Installing update${nextVersion}...`);
      await installUpdate();
      setStatus("Update installed. Restart the app to finish.");
    } catch (e) {
      setStatus(`Updater error: ${String(e)}`);
    }
  };

  const startKeyDrag = (event: React.PointerEvent, key: LayoutKey) => {
    if (!editMode || !stageRef.current) return;
    event.preventDefault();
    event.stopPropagation();

    const keyId = key.ledIndex;
    setActiveKeyId(keyId);

    const stageRect = stageRef.current.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const initial = keyOffsets[keyId] ?? { x: 0, y: 0 };
    draggedKeyRef.current = false;

    const onMove = (moveEvent: PointerEvent) => {
      const dxPct = ((moveEvent.clientX - startX) / stageRect.width) * 100;
      const dyPct = ((moveEvent.clientY - startY) / stageRect.height) * 100;
      if (Math.abs(moveEvent.clientX - startX) > 2 || Math.abs(moveEvent.clientY - startY) > 2) {
        draggedKeyRef.current = true;
      }
      setKeyOffsets((prev) => ({
        ...prev,
        [keyId]: { x: initial.x + dxPct, y: initial.y + dyPct }
      }));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const selectedPerKeyHex = activeKeyId !== null ? normalizeHex(perKeyColors[activeKeyId] ?? hex) : normalizeHex(hex);
  const activeLayoutKey = activeKeyId !== null ? layoutKeys.find((key) => key.ledIndex === activeKeyId) ?? null : null;
  const rebindTargetKey = rebindTargetKeyId !== null ? layoutKeys.find((key) => key.ledIndex === rebindTargetKeyId) ?? null : null;

  const remappedKeys = useMemo(
    () =>
      Object.entries(remapBindings)
        .map(([fromLed, toLed]) => {
          const fromKey = layoutKeys.find((key) => key.ledIndex === Number(fromLed));
          const toKey = layoutKeys.find((key) => key.ledIndex === toLed);
          if (!fromKey || !toKey) return null;
          return {
            fromLed: Number(fromLed),
            toLed,
            fromName: fromKey.name,
            toName: toKey.name
          };
        })
        .filter((item): item is { fromLed: number; toLed: number; fromName: string; toName: string } => item !== null),
    [remapBindings, layoutKeys]
  );

  const applyColorToSelectedKey = (nextHex: string) => {
    if (activeKeyId === null) return;
    const normalized = normalizeHex(nextHex);
    setPerKeyColors((prev) => ({
      ...prev,
      [activeKeyId]: normalized
    }));
  };

  const fillAllKeysWithColor = (nextHex: string) => {
    const normalized = normalizeHex(nextHex);
    setPerKeyColors(
      Object.fromEntries(layoutKeys.map((key) => [key.ledIndex, normalized]))
    );
  };

  const clearPerKeyColors = () => {
    fillAllKeysWithColor("#000000");
  };

  const paintKey = (ledIndex: number, nextHex: string) => {
    const normalized = normalizeHex(nextHex);
    setPerKeyColors((prev) => {
      if (prev[ledIndex] === normalized) return prev;
      return {
        ...prev,
        [ledIndex]: normalized
      };
    });
  };

  const stopPerKeyPainting = useCallback(() => {
    perKeyPaintModeRef.current = null;
  }, []);

  const closeRebindFlow = useCallback(() => {
    setShowRebindPrompt(false);
    setShowRebindKeyboard(false);
    setRebindTargetKeyId(null);
  }, []);

  useEffect(() => {
    window.addEventListener("pointerup", stopPerKeyPainting);
    return () => window.removeEventListener("pointerup", stopPerKeyPainting);
  }, [stopPerKeyPainting]);

  const startPerKeyPaint = (event: React.PointerEvent, key: LayoutKey) => {
    if (effect !== "PerKeyRgb") return;
    event.preventDefault();
    event.stopPropagation();

    const mode = event.button === 2 ? "erase" : "paint";
    perKeyPaintModeRef.current = mode;
    setActiveKeyId(key.ledIndex);
    paintKey(key.ledIndex, mode === "erase" ? "#000000" : hex);
  };

  const continuePerKeyPaint = (key: LayoutKey) => {
    if (effect !== "PerKeyRgb" || perKeyPaintModeRef.current === null) return;
    setActiveKeyId(key.ledIndex);
    paintKey(key.ledIndex, perKeyPaintModeRef.current === "erase" ? "#000000" : hex);
  };

  const startRebindFlow = (key: LayoutKey) => {
    setActiveKeyId(key.ledIndex);
    setRebindTargetKeyId(key.ledIndex);
    setShowRebindPrompt(true);
    setShowRebindKeyboard(false);
  };

  const openRebindKeyboard = () => {
    setShowRebindPrompt(false);
    setShowRebindKeyboard(true);
  };

  const selectRebindSourceKey = (sourceKey: LayoutKey) => {
    if (!rebindTargetKey) return;
    invoke("remap_key_binding", {
      binding: {
        fromLedIndex: rebindTargetKey.ledIndex,
        toLedIndex: sourceKey.ledIndex
      },
      wireless
    })
      .then(() => {
        setRemapBindings((prev) => {
          const next = { ...prev };
          if (rebindTargetKey.ledIndex === sourceKey.ledIndex) {
            delete next[rebindTargetKey.ledIndex];
          } else {
            next[rebindTargetKey.ledIndex] = sourceKey.ledIndex;
          }
          return next;
        });
        setStatus(`Rebound ${rebindTargetKey.name} to ${sourceKey.name}`);
      })
      .catch((error) => {
        setStatus(String(error));
      })
      .finally(() => {
        closeRebindFlow();
      });
  };

  const getPreviewColor = useCallback((k: LayoutKey): Rgb => {
    const nx = k.x1 / 650;
    const ny = k.y1 / 265;
    const base = hexToRgb(hex);
    const perKeyBase = hexToRgb(normalizeHex(perKeyColors[k.ledIndex] ?? hex));
    const speedFactor = 0.4 + speed * 0.35;
    const brightnessFactor = (brightness + 3) / 5;
    const t = previewT * speedFactor;

    switch (effect) {
      case "Off":
        return { r: 0, g: 0, b: 0 };
      case "Static":
        return mulRgb(base, brightnessFactor);
      case "PerKeyRgb":
        return mulRgb(perKeyBase, brightnessFactor);
      case "Breathing": {
        const p = (Math.sin(t * Math.PI * 2 * 0.7) + 1) / 2;
        return mulRgb(base, p * brightnessFactor);
      }
      case "Spectrum":
        return hsvToRgb((t * 0.12) % 1, 1, brightnessFactor);
      case "Raindrops": {
        const seed = (k.ledIndex * 37) % 100;
        const phase = (t * 0.6 + seed / 37) % 1;
        const pulse = phase < 0.2 ? phase / 0.2 : phase < 0.45 ? 1 - (phase - 0.2) / 0.25 : 0;
        const col = randomColor ? hsvToRgb((seed / 100 + t * 0.07) % 1, 1, 1) : base;
        return mulRgb(col, pulse * brightnessFactor);
      }
      case "Ripple": {
        if (layoutKeys.length === 0) return mulRgb(base, 0);
        const period = 1.9;
        const step = Math.floor(previewT / period);
        const phase = (previewT % period) / period;
        const animPhase = (phase * speedFactor) % 1;
        const idx = Math.floor(hash01(step, 233) * layoutKeys.length) % layoutKeys.length;
        const src = layoutKeys[idx];
        const sx = src.x1 / 650;
        const sy = src.y1 / 265;
        const dist = Math.hypot(nx - sx, ny - sy);
        const wave = animPhase * 1.45;
        const diff = Math.abs(dist - wave);
        const amp = diff < 0.12 ? 1 - diff / 0.12 : 0;
        const col = randomColor ? hsvToRgb((dist * 2 + t * 0.08) % 1, 1, 1) : base;
        return mulRgb(col, amp * brightnessFactor);
      }
      case "Twinkle": {
        if (layoutKeys.length === 0) return { r: 0, g: 0, b: 0 };
        const stepDuration = 0.22;
        const fadeSteps = 6;
        const currentStep = Math.floor(previewT / stepDuration);
        const phase = (previewT % stepDuration) / stepDuration;
        const animPhase = Math.min(1, phase * speedFactor);
        let amp = 0;
        let colorStep: number | undefined;

        for (let age = 0; age < fadeSteps; age++) {
          const step = currentStep - age;
          if (step < 0) continue;
          const idx = Math.floor(hash01(step, 517) * layoutKeys.length) % layoutKeys.length;
          const litLed = layoutKeys[idx].ledIndex;
          if (litLed !== k.ledIndex) continue;
          const ageFade = Math.max(0, 1 - age / fadeSteps);
          const pulse = age === 0 ? (1 - animPhase * 0.25) : 1;
          amp += ageFade * pulse;
          if (colorStep === undefined) colorStep = step;
        }

        amp = Math.min(1, amp) * brightnessFactor;
        const col = randomColor ? hsvToRgb(hash01(colorStep ?? currentStep, k.ledIndex), 1, 1) : base;
        return mulRgb(col, amp);
      }
      case "Reaction": {
        if (layoutKeys.length === 0) return mulRgb(base, 0.05);
        const period = 0.58;
        const step = Math.floor(previewT / period);
        const phase = (previewT % period) / period;
        const animPhase = Math.min(1, phase * speedFactor);
        const idx = Math.floor(hash01(step, 91) * layoutKeys.length) % layoutKeys.length;
        const activeLed = layoutKeys[idx].ledIndex;
        const isActive = activeLed === k.ledIndex;
        const amp = isActive ? 1 - animPhase : 0.04;
        const col = randomColor ? hsvToRgb((hash01(step, k.ledIndex) + animPhase * 0.2) % 1, 1, 1) : base;
        return mulRgb(col, amp * brightnessFactor);
      }
      case "SineWave": {
        const waveY = Math.sin(nx * Math.PI * 5 - t * 3.2) * 0.28 + 0.5;
        const amp = Math.max(0, 1 - Math.abs(ny - waveY) / 0.2);
        const col = randomColor ? hsvToRgb((nx + t * 0.07) % 1, 1, 1) : base;
        return mulRgb(col, amp * brightnessFactor);
      }
      case "Rotating": {
        const ang = Math.atan2(ny - 0.5, nx - 0.5) / (Math.PI * 2);
        return hsvToRgb((ang + t * 0.15) % 1, 1, brightnessFactor);
      }
      case "Waterfall":
        return hsvToRgb((ny * 0.8 + t * 0.12) % 1, randomColor ? 1 : 0.85, brightnessFactor);
      case "FlashAway": {
        if (layoutKeys.length === 0) return { r: 0, g: 0, b: 0 };
        const period = 1.15;
        const step = Math.floor(previewT / period);
        const phase = (previewT % period) / period;
        const animPhase = (phase * speedFactor) % 1;
        const idx = Math.floor(hash01(step, 711) * layoutKeys.length) % layoutKeys.length;
        const src = layoutKeys[idx];
        const sx = src.x1 / 650;
        const sy = src.y1 / 265;
        const rowGap = Math.abs(ny - sy);
        if (rowGap > 0.09) return { r: 0, g: 0, b: 0 };
        const trailHead = sx + animPhase * 0.45;
        const dist = Math.abs(nx - trailHead);
        const amp = Math.max(0, 1 - dist / 0.22) * (1 - animPhase * 0.35);
        const col = randomColor ? hsvToRgb((hash01(step, k.ledIndex) + animPhase * 0.3) % 1, 1, 1) : base;
        return mulRgb(col, amp * brightnessFactor);
      }
      default:
        return mulRgb(base, brightnessFactor);
    }
  }, [previewT, effect, hex, brightness, speed, randomColor, layoutKeys, perKeyColors]);

  const edgeLights = useMemo(
    () => buildEdgeLightSegments(layoutKeys, keyOffsets, getPreviewColor, lightWidthScale, lightHeightScale, lightThicknessRatio),
    [layoutKeys, keyOffsets, getPreviewColor, lightWidthScale, lightHeightScale, lightThicknessRatio]
  );

  return (
    <div className="studio-shell">
      <TopBar
        activeNav={activeNav}
        onChangeNav={(nav) => {
          setActiveNav(nav);
          if (nav === "settings") {
            setShowSettingsModal(true);
          } else {
            setShowSettingsModal(false);
          }
          if (nav === "devices") {
            setActiveDeviceTab((prev) => (prev === "keyboard" ? "mouse" : "keyboard"));
          } else if (nav === "home" || nav === "lighting") {
            setActiveDeviceTab("keyboard");
          }
        }}
        activeDeviceTab={activeDeviceTab}
        onChangeDeviceTab={setActiveDeviceTab}
        onOpenShop={() => {
          openExternal("https://cybeart.com").catch((err) => {
            console.error("Could not open Cybeart website:", err);
          });
        }}
        onMinimize={handleMinimize}
        onMaximize={handleMaximize}
        onClose={handleClose}
      />

      <main className="studio-grid">
        <div className="studio-left-col">
          {activeDeviceTab === "keyboard" ? (
            <DeviceCard
              device={selectedDevice}
              wireless={wireless}
              onToggleWireless={() => setWireless((prev) => !prev)}
              onSwitchToMouse={() => setActiveDeviceTab("mouse")}
              effect={effect}
              hex={hex}
              isFullKeyboard={isFullKeyboard}
              layoutKeys={layoutKeys}
              keyOffsets={keyOffsets}
              editMode={editMode}
              activeKeyId={activeKeyId}
              activeLayoutKey={activeLayoutKey}
              perKeyColors={perKeyColors}
              edgeLights={edgeLights}
              showRebindPrompt={showRebindPrompt}
              stageRef={stageRef}
              draggedKeyRef={draggedKeyRef}
              layoutPadding={layoutPadding}
              layoutOffsetX={layoutOffsetX}
              layoutOffsetY={layoutOffsetY}
              layoutScale={layoutScale}
              layoutScaleX={layoutScaleX}
              layoutScaleY={layoutScaleY}
              imageOffsetX={imageOffsetX}
              imageOffsetY={imageOffsetY}
              imageScaleX={imageScaleX}
              imageScaleY={imageScaleY}
              getPreviewColor={getPreviewColor}
              onStartPerKeyPaint={startPerKeyPaint}
              onContinuePerKeyPaint={continuePerKeyPaint}
              onStartKeyDrag={startKeyDrag}
              onSetActiveKeyId={setActiveKeyId}
              onPaintKey={paintKey}
              onStartRebindFlow={startRebindFlow}
              onOpenRebindKeyboard={openRebindKeyboard}
              onCloseRebindFlow={closeRebindFlow}
            />
          ) : (
            <MouseDeviceCard onSwitchToKeyboard={() => setActiveDeviceTab("keyboard")} />
          )}

          <div className="studio-bottom-left-row">
            <ProfileCard onShopNow={handleShopNow} />
            <MacrosCard />
          </div>
        </div>

        <div className="studio-right-col">
          {activeDeviceTab === "keyboard" ? (
            <LightingPanel
              effect={effect}
              onChangeEffect={setEffect}
              hex={hex}
              onChangeHex={setHex}
              selectedPerKeyHex={selectedPerKeyHex}
              activeKeyId={activeKeyId}
              onApplyColorToSelectedKey={applyColorToSelectedKey}
              onFillAllKeys={fillAllKeysWithColor}
              onClearPerKeyColors={clearPerKeyColors}
              brightness={brightness}
              onChangeBrightness={setBrightness}
              speed={speed}
              onChangeSpeed={setSpeed}
              randomColor={randomColor}
              onChangeRandomColor={setRandomColor}
              onApplyEffect={applyEffect}
              onApplyPreset={applyPreset}
              status={status}
            />
          ) : (
            <MousePerformancePanel />
          )}
        </div>

        <div className="studio-junction-slot">
          <CircleMenu
            items={[
              {
                label: "Add New Device",
                icon: <PlusCircle size={18} />,
                onClick: () => setStatus("Add New Device: select USB or 2.4G receiver")
              },
              {
                label: "Auto Detect",
                icon: <Radar size={18} />,
                onClick: () => setStatus("Auto Detect: Nighthawk 75 ready")
              },
              {
                label: "Manually Select",
                icon: <SlidersHorizontal size={18} />,
                onClick: () => {
                  setActiveDeviceTab((prev) => (prev === "keyboard" ? "mouse" : "keyboard"));
                }
              }
            ]}
          />
        </div>

        {showRebindKeyboard && (
          <RebindDrawer
            rebindTargetKey={rebindTargetKey}
            rebindTargetKeyId={rebindTargetKeyId}
            remappedKeys={remappedKeys}
            layoutKeys={layoutKeys}
            onClose={closeRebindFlow}
            onSelectSourceKey={selectRebindSourceKey}
          />
        )}

        {showSettingsModal && (
          <div className="studio-settings-overlay" onClick={() => setShowSettingsModal(false)}>
            <div className="studio-settings-modal" onClick={(e) => e.stopPropagation()}>
              <div className="studio-settings-header">
                <div>
                  <div className="studio-kicker">SYSTEM</div>
                  <h2 className="studio-section-title">SETTINGS</h2>
                </div>
                <button
                  type="button"
                  className="studio-chip"
                  onClick={() => {
                    setShowSettingsModal(false);
                    setActiveNav("home");
                  }}
                >
                  CLOSE
                </button>
              </div>
              <div className="studio-settings-rows">
                <div className="studio-settings-row">
                  <span>DEVICE</span>
                  <span>NIGHTHAWK 75</span>
                </div>
                <div className="studio-settings-row">
                  <span>APP VERSION</span>
                  <span>CYBEART CONTROL CENTER</span>
                </div>
              </div>
              <button type="button" className="studio-apply-btn" onClick={checkForUpdates}>
                CHECK FOR UPDATES
              </button>
              {status && <div className="studio-status-line">{status}</div>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
