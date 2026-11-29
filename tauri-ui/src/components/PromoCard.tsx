import type { MouseEvent } from "react";
import keyboardPromoImage from "../assets/keyboard-batman-transparent.png";
import cybeartLogo from "../assets/cybeart-logo.png";

type PromoCardProps = {
  onShopNow: (event: MouseEvent<HTMLAnchorElement>) => void;
};

export function PromoCard({ onShopNow }: PromoCardProps) {
  return (
    <a
      className="card bottom-card promo-card"
      href="https://cybeart.com"
      onClick={onShopNow}
      aria-label="Play Bolder — Visit cybeart.com"
    >
      <div className="promo-logo-mark">
        <img src={cybeartLogo} alt="" className="promo-logo-img" />
      </div>

      <div className="promo-text">
        <span>PLAY </span>
        <span className="promo-text-accent">BOLDER</span>
      </div>

      <img
        src={keyboardPromoImage}
        alt="Nighthawk 75"
        className="promo-keyboard-img"
      />
    </a>
  );
}
