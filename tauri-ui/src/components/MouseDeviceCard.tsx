import { ChevronLeft } from "lucide-react";
import mouseTempImage from "../assets/mouse-temp.svg";
import SlingButton from "./ui/SlingButton";
import TiltedCard from "./ui/TiltedCard";

type MouseDeviceCardProps = {
  onSwitchToKeyboard: () => void;
};

export function MouseDeviceCard({ onSwitchToKeyboard }: MouseDeviceCardProps) {
  return (
    <TiltedCard
      containerWidth="100%"
      containerHeight="100%"
      imageWidth="100%"
      imageHeight="100%"
      radius={24}
      perspective={1400}
      rotateAmplitude={4}
      scaleOnHover={1.008}
      glare={0.18}
      shadow={0.25}
      showTooltip={false}
      intro={false}
      faceClassName="studio-card studio-device-card"
    >
      <div className="studio-device-top">
        <h1 className="studio-hero-title">
          ARTEMIS
          <br />
          PRO
        </h1>

        <div className="studio-connection-chip">
          <span className="connection-dot" />
          <span>2.4G · 92%</span>
        </div>
      </div>

      <div className="studio-keyboard-wrap">
        <div className="mouse-preview-stage">
          <div className="mouse-callout-left">
            <div className="mouse-callout-row">
              <span className="studio-callout-pill">LEFT CLICK</span>
              <span className="studio-callout-line" />
            </div>
            <div className="mouse-callout-row">
              <span className="studio-callout-pill">BACK</span>
              <span className="studio-callout-line" />
            </div>
          </div>

          <div className="mouse-image-wrap">
            <img src={mouseTempImage} alt="Artemis Mouse" className="mouse-preview-img" />
          </div>

          <div className="mouse-callout-right">
            <div className="mouse-callout-row">
              <span className="studio-callout-line" />
              <span className="studio-callout-pill">MIDDLE CLICK</span>
            </div>
            <div className="mouse-callout-row">
              <span className="studio-callout-line" />
              <span className="studio-callout-pill">FORWARD</span>
            </div>
          </div>
        </div>
      </div>

      <div className="studio-device-bottom">
        <div className="studio-device-sub">
          WIRELESS
          <br />
          GAMING MOUSE
        </div>
      </div>

      <div className="notch-bottom-left">
        <SlingButton
          onSend={onSwitchToKeyboard}
          padColor="#E4E4E6"
          iconColor="#080808"
          accentColor="#C1121F"
          wellColor="#1A1A1D"
          bandColor="#5A5B60"
          size={40}
          strokeWidth={2.5}
          armAt={34}
          maxPull={110}
          particles={10}
          ariaLabel="Switch to Nighthawk 75"
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
        </SlingButton>
      </div>
    </TiltedCard>
  );
}
