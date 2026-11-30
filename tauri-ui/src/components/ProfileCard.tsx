import { useState, type MouseEvent } from "react";
import TiltedCard from "./ui/TiltedCard";

type ProfileCardProps = {
  onShopNow: (event: MouseEvent<HTMLAnchorElement>) => void;
};

const PROFILES = [
  { id: 1, title: "PROFILE 1", mode: "GAMING" },
  { id: 2, title: "PROFILE 2", mode: "WORK" },
  { id: 3, title: "PROFILE 3", mode: "CUSTOM" }
];

export function ProfileCard({ onShopNow }: ProfileCardProps) {
  const [idx, setIdx] = useState(0);
  const current = PROFILES[idx];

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
      glare={0.22}
      shadow={0.25}
      showTooltip={false}
      intro={false}
      faceClassName="studio-card studio-profile-card"
      onClick={() => setIdx((prev) => (prev + 1) % PROFILES.length)}
    >
      <div className="studio-kicker">ACTIVE PROFILE</div>
      <h2 className="studio-section-title studio-profile-title">{current.title}</h2>
      <div className="studio-profile-sub">{current.mode} · 2 MORE PROFILES</div>

      <div className="notch-bottom-right" onClick={(e) => e.stopPropagation()}>
        <a
          className="notch-shop-pill"
          href="https://cybeart.com"
          onClick={onShopNow}
        >
          SHOP
          <br />
          CYBEART.COM
        </a>
      </div>
    </TiltedCard>
  );
}
