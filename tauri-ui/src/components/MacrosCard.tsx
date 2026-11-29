export function MacrosCard() {
  return (
    <section className="card bottom-card macros-card">
      <div className="card-header-row">
        <h2 className="card-heading">Macros</h2>
        <span className="card-chevron" aria-hidden="true">›</span>
      </div>

      <div className="macros-empty">
        <div className="macro-keycap-graphic" aria-hidden="true">
          <span className="macro-keycap-ghost left" />
          <span className="macro-keycap-main">M</span>
          <span className="macro-keycap-ghost right" />
        </div>
        <div className="macros-empty-title">No macros yet</div>
        <div className="macros-empty-sub">Create your first macro</div>
        <button type="button" className="macros-create-btn">
          Create Macro
        </button>
      </div>
    </section>
  );
}
