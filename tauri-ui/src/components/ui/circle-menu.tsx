import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const CONSTANTS = {
  itemSize: 44,
  triggerSize: 50,
  radius: 92,
  openStagger: 0.04,
  closeStagger: 0.06
};

const pointOnRightSemiCircle = (index: number, total: number, r: number) => {
  if (total <= 1) return { x: r, y: 0 };
  const startAngle = -Math.PI * 0.36;
  const endAngle = Math.PI * 0.36;
  const theta = startAngle + (index / (total - 1)) * (endAngle - startAngle);
  return {
    x: r * Math.cos(theta),
    y: r * Math.sin(theta)
  };
};

export interface CircleMenuItemConfig {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
}

interface MenuItemProps {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
  index: number;
  totalItems: number;
  isOpen: boolean;
  onClose: () => void;
}

const MenuItem = ({
  icon,
  label,
  onClick,
  index,
  totalItems,
  isOpen,
  onClose
}: MenuItemProps) => {
  const { x, y } = pointOnRightSemiCircle(index, totalItems, CONSTANTS.radius);
  const [hovering, setHovering] = useState(false);

  return (
    <motion.button
      type="button"
      className="circle-menu-item"
      aria-label={label}
      initial={false}
      animate={{
        x: isOpen ? x : 0,
        y: isOpen ? y : 0,
        scale: isOpen ? 1 : 0.4,
        opacity: isOpen ? 1 : 0
      }}
      whileHover={isOpen ? { scale: 1.12 } : undefined}
      transition={{
        delay: isOpen ? index * CONSTANTS.openStagger : (totalItems - 1 - index) * CONSTANTS.closeStagger,
        type: "spring",
        stiffness: 320,
        damping: 26
      }}
      style={{
        height: CONSTANTS.itemSize,
        width: CONSTANTS.itemSize,
        pointerEvents: isOpen ? "auto" : "none"
      }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onClick={() => {
        onClick?.();
        onClose();
      }}
    >
      {icon}
      {isOpen && hovering && <span className="circle-menu-label">{label}</span>}
    </motion.button>
  );
};

interface MenuTriggerProps {
  setIsOpen: (isOpen: boolean) => void;
  isOpen: boolean;
  itemsLength: number;
  closeAnimationCallback: () => void;
  openIcon?: ReactNode;
  closeIcon?: ReactNode;
}

const MenuTrigger = ({
  setIsOpen,
  isOpen,
  itemsLength,
  closeAnimationCallback,
  openIcon,
  closeIcon
}: MenuTriggerProps) => {
  const animate = useAnimationControls();
  const shakeAnimation = useAnimationControls();

  const scaleTransition = Array.from({ length: Math.max(1, itemsLength - 1) })
    .map((_, index) => index + 1)
    .reduce((acc, _, index) => {
      acc.push(1 + index * 0.14);
      return acc;
    }, [] as number[]);

  const closeAnimation = async () => {
    shakeAnimation.start({
      translateX: [0, 2, -2, 0, 2, -2, 0],
      transition: {
        duration: CONSTANTS.closeStagger,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop"
      }
    });

    for (let i = 0; i < scaleTransition.length; i++) {
      await animate.start({
        scale: Math.min(scaleTransition[i], 1.3),
        transition: {
          duration: CONSTANTS.closeStagger / 2,
          ease: "linear"
        }
      });
      if (i !== scaleTransition.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, CONSTANTS.closeStagger * 1000));
      }
    }

    shakeAnimation.stop();
    shakeAnimation.start({
      translateX: 0,
      transition: { duration: 0 }
    });

    animate.start({
      scale: 1,
      transition: { duration: 0.12, ease: "backInOut" }
    });
  };

  return (
    <motion.div animate={shakeAnimation} className="circle-menu-trigger-wrap">
      <motion.button
        type="button"
        animate={animate}
        className={`circle-menu-trigger ${isOpen ? "active" : ""}`}
        aria-label={isOpen ? "Close device options" : "Add or detect device"}
        aria-expanded={isOpen}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
            closeAnimationCallback();
            closeAnimation();
          } else {
            setIsOpen(true);
          }
        }}
      >
        <AnimatePresence mode="popLayout">
          {isOpen ? (
            <motion.span
              key="menu-close"
              className="circle-menu-icon-wrap"
              initial={{ opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.18 }}
            >
              {closeIcon}
            </motion.span>
          ) : (
            <motion.span
              key="menu-open"
              className="circle-menu-icon-wrap"
              initial={{ opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.18 }}
            >
              {openIcon}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
};

export function CircleMenu({
  items,
  openIcon = <Plus size={22} strokeWidth={2.4} />,
  closeIcon = <X size={20} strokeWidth={2.4} />
}: {
  items: CircleMenuItemConfig[];
  openIcon?: ReactNode;
  closeIcon?: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const animate = useAnimationControls();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [isOpen]);

  const closeAnimationCallback = async () => {
    await animate.start({
      rotate: -180,
      filter: "blur(1px)",
      transition: {
        duration: CONSTANTS.closeStagger * (items.length + 1),
        ease: "linear"
      }
    });
    await animate.start({
      rotate: 0,
      filter: "blur(0px)",
      transition: { duration: 0 }
    });
  };

  return (
    <div ref={rootRef} className="circle-menu-root">
      <MenuTrigger
        setIsOpen={setIsOpen}
        isOpen={isOpen}
        itemsLength={items.length}
        closeAnimationCallback={closeAnimationCallback}
        openIcon={openIcon}
        closeIcon={closeIcon}
      />
      <motion.div animate={animate} className="circle-menu-items-ring">
        {items.map((item, index) => (
          <MenuItem
            key={`circle-item-${item.label}`}
            icon={item.icon}
            label={item.label}
            onClick={item.onClick}
            index={index}
            totalItems={items.length}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
          />
        ))}
      </motion.div>
    </div>
  );
}
