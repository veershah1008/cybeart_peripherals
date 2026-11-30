import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export interface LiquidMenuItem {
  label: string;
  onClick?: () => void;
  active?: boolean;
}

interface LiquidMorphMenuProps {
  items?: LiquidMenuItem[];
}

function MenuButton({
  label,
  onClick,
  isOpen,
  index,
  active,
}: {
  label: string;
  onClick?: () => void;
  isOpen: boolean;
  index: number;
  active?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const animatingRef = useRef(false);
  const pendingLeaveRef = useRef(false);
  const chars = label.split("");
  const lockDuration = 30 * chars.length + 300;

  const handleEnter = useCallback(() => {
    pendingLeaveRef.current = false;
    if (hovered) return;
    setHovered(true);
    animatingRef.current = true;
    window.setTimeout(() => {
      animatingRef.current = false;
      if (pendingLeaveRef.current) {
        pendingLeaveRef.current = false;
        setHovered(false);
      }
    }, lockDuration);
  }, [hovered, lockDuration]);

  const handleLeave = useCallback(() => {
    if (animatingRef.current) {
      pendingLeaveRef.current = true;
    } else {
      setHovered(false);
    }
  }, []);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`liquid-menu-item-btn ${active ? "active" : ""}`}
      animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -12 }}
      transition={{
        duration: 0.4,
        delay: isOpen ? 0.32 + 0.07 * index : 0,
        ease,
      }}
    >
      <div className="liquid-menu-chars">
        {chars.map((char, i) => (
          <span key={i} className="liquid-menu-char-mask">
            <span
              className="liquid-menu-char-stack"
              style={{
                transitionProperty: "transform",
                transitionDuration: hovered ? "750ms" : "0ms",
                transitionDelay: hovered ? `${28 * i}ms` : "0ms",
                transform: hovered ? "translateY(-50%)" : "translateY(0%)",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <span className="liquid-menu-char">
                {char === " " ? "\u00A0" : char}
              </span>
              <span className="liquid-menu-char" aria-hidden="true">
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          </span>
        ))}
      </div>
    </motion.button>
  );
}

export default function LiquidMorphMenu({ items }: LiquidMorphMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const menuItems: LiquidMenuItem[] = items ?? [
    { label: "Nighthawk 75" },
    { label: "Artemis" },
    { label: "Shop" },
  ];

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <motion.div
          className="liquid-menu-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease }}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <motion.div
        ref={containerRef}
        className="liquid-menu-anchor"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease }}
      >
        <motion.div
          className="liquid-menu-shell"
          onClick={() => {
            if (!isOpen) setIsOpen(true);
          }}
          style={{
            cursor: isOpen ? "default" : "pointer",
          }}
          animate={{
            width: isOpen ? 280 : 34,
            height: isOpen ? "calc(100vh - 28px)" : 34,
            borderRadius: isOpen ? 22 : 999,
            scale: 1,
          }}
          whileHover={isOpen ? undefined : { scale: 1.06 }}
          transition={{
            duration: 0.72,
            ease,
            height: { duration: isOpen ? 0.72 : 0.22, ease },
            width: { duration: isOpen ? 0.65 : 0.26, ease },
            scale: { duration: 0.2, ease },
          }}
        >
          {/* Red accent background layer (liquid morph base) */}
          <motion.div
            className="liquid-menu-accent-layer"
            animate={{
              backgroundColor: isOpen ? "#C1121F" : "#080808",
              borderColor: isOpen ? "#C1121F" : "#080808",
            }}
            transition={{ duration: isOpen ? 0.15 : 0.3, ease }}
          />

          {/* Dark circle expanding from top-left */}
          <motion.div
            className="liquid-menu-dark-circle"
            animate={{
              top: isOpen ? "-25%" : "-210%",
              left: isOpen ? "-25%" : "-210%",
            }}
            transition={{
              duration: 0.75,
              ease,
              delay: isOpen ? 0.08 : 0,
            }}
          />

          {/* Top bar inside shell: hamburger / X + Menu label */}
          <motion.div
            className="liquid-menu-header"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen((prev) => !prev);
            }}
            animate={{
              paddingLeft: isOpen ? 22 : 5,
              paddingRight: isOpen ? 22 : 5,
              paddingTop: isOpen ? 20 : 0,
              height: isOpen ? 64 : 34,
            }}
            transition={{ duration: 0.65, ease }}
          >
            <div className="liquid-menu-hamburger" aria-label={isOpen ? "Close menu" : "Open menu"}>
              <motion.span
                className="liquid-menu-bar"
                animate={{
                  rotate: isOpen ? 45 : 0,
                  y: isOpen ? 0 : -5,
                  backgroundColor: "#f5f5f7",
                }}
                transition={{ duration: 0.35, ease }}
              />
              <motion.span
                className="liquid-menu-bar"
                animate={{
                  opacity: isOpen ? 0 : 1,
                  scaleX: isOpen ? 0 : 1,
                  backgroundColor: "#f5f5f7",
                }}
                transition={{ duration: 0.25, ease }}
              />
              <motion.span
                className="liquid-menu-bar"
                animate={{
                  rotate: isOpen ? -45 : 0,
                  y: isOpen ? 0 : 5,
                  backgroundColor: "#f5f5f7",
                }}
                transition={{ duration: 0.35, ease }}
              />
            </div>

            {isOpen && (
              <motion.span
                className="liquid-menu-title"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.2, ease }}
              >
                MENU
              </motion.span>
            )}
          </motion.div>

          {/* Menu items */}
          <div
            className="liquid-menu-items"
            style={{
              pointerEvents: isOpen ? "auto" : "none",
              opacity: isOpen ? 1 : 0,
              flex: isOpen ? 1 : 0,
            }}
          >
            {menuItems.map((item, idx) => (
              <MenuButton
                key={item.label}
                label={item.label}
                active={item.active}
                onClick={() => {
                  item.onClick?.();
                  setIsOpen(false);
                }}
                isOpen={isOpen}
                index={idx}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
