import { renderedKeyBoxRect } from "../data/keyboardLayout";
import type { LayoutKey, RemappedKeyItem } from "../types/cybeart";

type RebindDrawerProps = {
  rebindTargetKey: LayoutKey | null;
  rebindTargetKeyId: number | null;
  remappedKeys: RemappedKeyItem[];
  layoutKeys: LayoutKey[];
  onClose: () => void;
  onSelectSourceKey: (key: LayoutKey) => void;
};

export function RebindDrawer({
  rebindTargetKey,
  rebindTargetKeyId,
  remappedKeys,
  layoutKeys,
  onClose,
  onSelectSourceKey
}: RebindDrawerProps) {
  return (
    <section className="rebind-drawer">
      <div className="rebind-drawer-header">
        <div className="modal-kicker">KEYBOARD REBIND</div>
        <button type="button" className="ghost-button rebind-drawer-close" onClick={onClose}>
          Close
        </button>
      </div>
      <p className="rebind-keyboard-subtitle">
        {rebindTargetKey ? `Choose a new binding for ${rebindTargetKey.name}` : "Current remapped keys"}
      </p>
      <div className="remap-summary">
        {remappedKeys.length > 0 ? (
          remappedKeys.map((item) => (
            <div key={`${item.fromLed}-${item.toLed}`} className="remap-chip">
              <span>{item.fromName}</span>
              <span>→ {item.toName}</span>
            </div>
          ))
        ) : (
          <div className="remap-empty">No keys are currently remapped.</div>
        )}
      </div>
      <div className="rebind-keyboard-stage">
        {layoutKeys.map((key) => {
          const rect = renderedKeyBoxRect(key, {});
          const isTarget = key.ledIndex === rebindTargetKeyId;
          return (
            <button
              key={`rebind-${key.ledIndex}`}
              type="button"
              className={`rebind-key ${isTarget ? "selected" : ""}`}
              style={{
                left: `${rect.left}%`,
                top: `${rect.top}%`,
                width: `${rect.right - rect.left}%`,
                height: `${rect.bottom - rect.top}%`
              }}
              onClick={() => onSelectSourceKey(key)}
            >
              {key.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
