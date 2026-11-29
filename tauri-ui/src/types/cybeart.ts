export type EffectName =
  | "Static"
  | "Breathing"
  | "Spectrum"
  | "Raindrops"
  | "Ripple"
  | "Twinkle"
  | "Reaction"
  | "SineWave"
  | "Rotating"
  | "Waterfall"
  | "FlashAway"
  | "PerKeyRgb"
  | "Off";

export const effects: EffectName[] = [
  "Static",
  "Breathing",
  "Spectrum",
  "Raindrops",
  "Ripple",
  "Twinkle",
  "Reaction",
  "SineWave",
  "Rotating",
  "Waterfall",
  "FlashAway",
  "PerKeyRgb",
  "Off"
];

export const effectLabel = (effectName: EffectName) =>
  effectName === "PerKeyRgb" ? "Per Key RGB" : effectName;

export type LayoutKey = {
  name: string;
  ledIndex: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  usePositionOverride?: boolean;
};

export type KeyOffset = {
  x: number;
  y: number;
};

export type Rgb = { r: number; g: number; b: number };
export type PerKeyColor = { ledIndex: number; hexColor: string };
export type KeyRemapMap = Record<number, number>;
export type DeviceId = "nighthawk75" | "nighthawk-full";

export type DeviceInfo = {
  id: DeviceId;
  name: string;
  description: string;
  image: string;
  lightingMask: string;
  aspectRatio: string;
  large?: boolean;
  connection: string;
  status: string;
};

export type RenderKeyRectPct = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

export type EdgeLightSeg = {
  x: number;
  y: number;
  w: number;
  h: number;
  color: Rgb;
};

export type RemappedKeyItem = {
  fromLed: number;
  toLed: number;
  fromName: string;
  toName: string;
};
