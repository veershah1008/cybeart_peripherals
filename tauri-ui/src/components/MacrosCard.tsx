import TiltedCard, { TiltedCardLayer } from "./ui/TiltedCard";

export function MacrosCard() {
  return (
    <TiltedCard
      containerWidth="100%"
      containerHeight="100%"
      imageWidth="100%"
      imageHeight="100%"
      radius={24}
      perspective={1100}
      rotateAmplitude={6}
      scaleOnHover={1.012}
      glare={0.26}
      shadow={0.3}
      showTooltip={false}
      intro={false}
      faceClassName="studio-card studio-macros-card"
    >
      <div className="studio-kicker studio-kicker-dark">MACROS</div>

      <TiltedCardLayer depth={22} className="studio-macro-keycap-layer">
        <div className="studio-macro-keycap" aria-hidden="true">
          <span>M</span>
        </div>
      </TiltedCardLayer>

      <div className="studio-macro-cta">
        CREATE YOUR
        <br />
        FIRST MACRO
      </div>
    </TiltedCard>
  );
}
