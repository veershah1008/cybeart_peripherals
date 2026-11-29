import { useState, type MouseEvent } from "react";
import { appWindow } from "@tauri-apps/api/window";
import cybeartLogo from "../assets/cybeart-logo.png";
import LiquidMorphMenu, { type LiquidMenuItem } from "./ui/liquid-morph-floating-menu";

export type DeviceTab = "keyboard" | "mouse";

type TopBarProps = {
  activeDeviceTab: DeviceTab;
  onChangeDeviceTab: (tab: DeviceTab) => void;
  onOpenShop: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
};

export function TopBar({
  activeDeviceTab,
  onChangeDeviceTab,
  onOpenShop,
  onMinimize,
  onMaximize,
  onClose
}: TopBarProps) {
  const [viewMode, setViewMode] = useState<"list" | "grid">("grid");

  const menuItems: LiquidMenuItem[] = [
    {
      label: "Nighthawk 75",
      active: activeDeviceTab === "keyboard",
      onClick: () => onChangeDeviceTab("keyboard")
    },
    {
      label: "Artemis",
      active: activeDeviceTab === "mouse",
      onClick: () => onChangeDeviceTab("mouse")
    },
    {
      label: "Shop Cybeart",
      onClick: onOpenShop
    }
  ];

  const handleDragMouseDown = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (
      target.closest("button") ||
      target.closest("a") ||
      target.closest("input") ||
      target.closest("select") ||
      target.closest(".window-controls")
    ) {
      return;
    }

    try {
      appWindow.startDragging().catch((err) => {
        console.log("Drag not supported or not available:", err);
      });
    } catch (err) {
      console.log("Error starting drag:", err);
    }
  };

  return (
    <header className="topbar" data-tauri-drag-region onMouseDown={handleDragMouseDown}>
      <div className="topbar-left" data-tauri-drag-region>
        <div className="topbar-menu-slot">
          <LiquidMorphMenu items={menuItems} />
        </div>

        <div className="brand-row" data-tauri-drag-region>
          <img src={cybeartLogo} alt="Cybeart" className="brand-logo" />
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-controls-row">
          <button className="desktop-dropdown" type="button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span>Desktop: Default</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <div className="avatar-placeholder" aria-label="User profile">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>

          <div className="window-controls">
            <button
              className="window-control-btn"
              onClick={onMinimize}
              title="Minimize"
              type="button"
            >
              −
            </button>
            <button
              className="window-control-btn"
              onClick={onMaximize}
              title="Maximize"
              type="button"
            >
              □
            </button>
            <button
              className="window-control-btn close"
              onClick={onClose}
              title="Close"
              type="button"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="topbar-sub-row">
          <div className="device-switcher" role="tablist" aria-label="Switch device">
            <button
              type="button"
              role="tab"
              aria-selected={activeDeviceTab === "keyboard"}
              className={`device-switch-btn ${activeDeviceTab === "keyboard" ? "active" : ""}`}
              onClick={() => onChangeDeviceTab("keyboard")}
              title="Nighthawk 75 Keyboard"
              aria-label="Keyboard"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="6" width="20" height="12" rx="2.5" />
                <line x1="6" y1="10" x2="6.01" y2="10" />
                <line x1="10" y1="10" x2="10.01" y2="10" />
                <line x1="14" y1="10" x2="14.01" y2="10" />
                <line x1="18" y1="10" x2="18.01" y2="10" />
                <line x1="7" y1="14" x2="17" y2="14" />
              </svg>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeDeviceTab === "mouse"}
              className={`device-switch-btn ${activeDeviceTab === "mouse" ? "active" : ""}`}
              onClick={() => onChangeDeviceTab("mouse")}
              title="Artemis Mouse"
              aria-label="Mouse"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="7" y="3" width="10" height="18" rx="5" />
                <line x1="12" y1="7" x2="12" y2="10" />
              </svg>
            </button>
          </div>

          <div className="view-toggle-row">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
              aria-label="List view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="5" width="16" height="5" rx="2" />
                <rect x="4" y="14" width="16" height="5" rx="2" />
              </svg>
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
                <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
                <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
                <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
