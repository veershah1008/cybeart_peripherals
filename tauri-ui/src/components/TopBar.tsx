import { type MouseEvent } from "react";
import { appWindow } from "@tauri-apps/api/window";
import LiquidMorphMenu, { type LiquidMenuItem } from "./ui/liquid-morph-floating-menu";

export type DeviceTab = "keyboard" | "mouse";
export type NavTab = "home" | "devices" | "lighting" | "macros" | "settings";

type TopBarProps = {
  activeNav: NavTab;
  onChangeNav: (nav: NavTab) => void;
  activeDeviceTab: DeviceTab;
  onChangeDeviceTab: (tab: DeviceTab) => void;
  onOpenShop: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
};

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: "home", label: "HOME" },
  { id: "devices", label: "DEVICES" },
  { id: "lighting", label: "LIGHTING" },
  { id: "macros", label: "MACROS" },
  { id: "settings", label: "SETTINGS" }
];

export function TopBar({
  activeNav,
  onChangeNav,
  activeDeviceTab,
  onChangeDeviceTab,
  onOpenShop,
  onMinimize,
  onMaximize,
  onClose
}: TopBarProps) {
  const menuItems: LiquidMenuItem[] = [
    {
      label: "Nighthawk 75",
      active: activeDeviceTab === "keyboard",
      onClick: () => {
        onChangeDeviceTab("keyboard");
        onChangeNav("home");
      }
    },
    {
      label: "Artemis",
      active: activeDeviceTab === "mouse",
      onClick: () => {
        onChangeDeviceTab("mouse");
        onChangeNav("devices");
      }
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
    <header className="studio-topbar" data-tauri-drag-region onMouseDown={handleDragMouseDown}>
      <div className="studio-topbar-left" data-tauri-drag-region>
        <div className="studio-menu-slot">
          <LiquidMorphMenu items={menuItems} />
        </div>

        <nav className="studio-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`studio-nav-link ${activeNav === item.id ? "active" : ""}`}
              onClick={() => onChangeNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="studio-topbar-right">
        <button className="studio-desktop-pill" type="button">
          DESKTOP: DEFAULT
        </button>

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
    </header>
  );
}
