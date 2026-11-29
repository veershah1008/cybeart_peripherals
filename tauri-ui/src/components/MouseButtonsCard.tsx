const MOUSE_BUTTONS = [
  "Left Click",
  "Right Click",
  "Side Button 1",
  "Side Button 2"
] as const;

export function MouseButtonsCard() {
  return (
    <section className="card bottom-card mouse-buttons-card">
      <div className="card-header-row">
        <h2 className="card-heading">Buttons</h2>
        <span className="card-chevron" aria-hidden="true">›</span>
      </div>

      <div className="mouse-buttons-list">
        {MOUSE_BUTTONS.map((label) => (
          <button key={label} type="button" className="mouse-button-row">
            <span className="mouse-button-left">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="7" y="3" width="10" height="18" rx="5" />
                <line x1="12" y1="7" x2="12" y2="10" />
              </svg>
              <span>{label}</span>
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}
