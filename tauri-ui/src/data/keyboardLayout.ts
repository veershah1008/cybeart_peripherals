import type { EdgeLightSeg, KeyOffset, LayoutKey, RenderKeyRectPct, Rgb } from "../types/cybeart";

// Calibrated from the full-size keyboard image. Dimensions are taken from the
// physical key definitions below; these values lock each key's top-left corner.
export const FULL_KEYBOARD_LOCKED_POSITIONS: Record<string, [number, number]> = {
  Esc:[3.13508,12.2993], F1:[12.4765,11.9603], F2:[17.0919,11.9603], F3:[21.4634,12.2993], F4:[26.3227,11.6214], F5:[33.3677,11.9603], F6:[37.9831,11.9603], F7:[42.5985,11.9603], F8:[47.2139,11.9603], F9:[54.137,12.2993], F10:[58.7523,12.2993], F11:[63.2458,12.2993], F12:[68.1051,12.2993], PrtSc:[73.4428,12.2993], Scroll:[79.0338,11.9603], Pause:[83.7711,12.2993],
  Grave:[3.25704,27.5088], "1":[7.62739,28.1868], "2":[12.3636,27.8478], "3":[16.9779,27.8478], "4":[21.5921,28.1868], "5":[26.3283,27.8478], "6":[30.8206,27.5088], "7":[35.5568,27.5088], "8":[39.9272,27.1698], "9":[44.7854,27.5088], "0":[49.3996,27.8478], Minus:[54.2578,27.8478], Equals:[58.994,27.8478], Backspace:[63.4863,28.5257],
  Tab:[2.89118,39.9616], Q:[9.82627,40.9786], W:[14.6844,40.3006], E:[19.4206,40.3006], R:[24.0349,40.9786], T:[28.7711,40.3006], Y:[33.0195,40.6396], U:[37.6338,40.6396], I:[42.4919,40.6396], O:[46.9842,40.9786], P:[51.8424,40.6396], LBracket:[56.4567,40.9786], RBracket:[61.1929,40.9786], Backslash:[65.9291,41.3176],
  CapsLock:[3.01313,53.0924], A:[10.9867,53.7704], S:[15.8448,53.4314], D:[20.4591,53.7704], F:[25.0734,53.4314], G:[29.8096,53.4314], H:[34.4238,53.7704], J:[38.7942,53.7704], K:[43.6523,53.7704], L:[48.3886,53.7704], Semicolon:[53.1248,54.1094], Quote:[57.861,53.7704], Enter:[62.3533,53.0924],
  LShift:[3.11313,65.5453], Z:[13.4295,66.5622], X:[18.4096,66.2232], C:[22.658,66.5622], V:[27.2722,66.9012], B:[32.1304,66.9012], N:[36.8666,66.5622], M:[41.237,66.9012], Comma:[45.9732,66.5622], Period:[50.5874,66.5622], Slash:[55.0797,66.2233], RShift:[59.8184,66.9012],
  LCtrl:[2.89118,77.9981], LWin:[8.66585,77.9981], LAlt:[14.9625,79.3371], Space:[21.1908,79.693], RAlt:[49.3201,79.693], Fn:[55.0947,79.015],
  Home:[73.4323,27.8478], PgUp:[73.5343,40.7291], Delete:[88.2083,79.2837], PgDn:[73.5343,54.8769], Up:[67.9456,66.9012], Left:[63.3302,79.354], Down:[67.8236,79.015], Right:[72.6829,79.354],
  NumLock:[79.2871,28.5257], NumDivide:[84.2439,28.5257], NumMultiply:[88.8349,28.5257], NumSubtract:[93.4259,28.5257], Num7:[79.531,40.6396], Num8:[84,40.6396], Num9:[88.7129,40.3006], NumAdd:[93.3171,42.6735], Num4:[79.531,53.7704], Num5:[84,53.0924], Num6:[88.8349,53.4314], Num1:[79.4091,66.9012], Num2:[84.122,66.9012], Num3:[88.7129,66.9012], NumEnter:[93.317,67.2402], Num0:[79.5309,79.354]
};

export const FULL_KEYBOARD_LAYOUT: LayoutKey[] = (() => {
  const keys: LayoutKey[] = [];
  let ledIndex = 0;
  const add = (name: string, x: number, y: number, width = 27, height = 27) => {
    keys.push({ name, ledIndex: ledIndex++, x1: x, y1: y, x2: x + width, y2: y + height, usePositionOverride: false });
  };
  const addRow = (y: number, entries: Array<[string, number]>, left = 18, unit = 27, gap = 2.2) => {
    let x = left;
    entries.forEach(([name, units]) => {
      add(name, x, y, unit * units, 27);
      x += unit * units + gap;
    });
  };

  add("Esc", 18, 29, 27);
  ["F1", "F2", "F3", "F4"].forEach((name, i) => add(name, 70 + i * 30, 29, 27));
  ["F5", "F6", "F7", "F8"].forEach((name, i) => add(name, 205 + i * 30, 29, 27));
  ["F9", "F10", "F11", "F12"].forEach((name, i) => add(name, 340 + i * 30, 29, 27));
  ["PrtSc", "Scroll", "Pause"].forEach((name, i) => add(name, 475 + i * 30, 29, 27));

  addRow(72, [["Grave", 1], ["1", 1], ["2", 1], ["3", 1], ["4", 1], ["5", 1], ["6", 1], ["7", 1], ["8", 1], ["9", 1], ["0", 1], ["Minus", 1], ["Equals", 1], ["Backspace", 2]]);
  addRow(105, [["Tab", 1.5], ["Q", 1], ["W", 1], ["E", 1], ["R", 1], ["T", 1], ["Y", 1], ["U", 1], ["I", 1], ["O", 1], ["P", 1], ["LBracket", 1], ["RBracket", 1], ["Backslash", 1.5]]);
  addRow(138, [["CapsLock", 1.75], ["A", 1], ["S", 1], ["D", 1], ["F", 1], ["G", 1], ["H", 1], ["J", 1], ["K", 1], ["L", 1], ["Semicolon", 1], ["Quote", 1], ["Enter", 2.25]]);
  addRow(171, [["LShift", 2.2], ["Z", 1], ["X", 1], ["C", 1], ["V", 1], ["B", 1], ["N", 1], ["M", 1], ["Comma", 1], ["Period", 1], ["Slash", 0.96], ["RShift", 1.65]]);
  addRow(204, [["LCtrl", 1.25], ["LWin", 1.25], ["LAlt", 1.05], ["Space", 6.5], ["RAlt", 1.25], ["Fn", 1.25], ["Menu", 1.25], ["RCtrl", 1.5]]);

  addRow(72, [["Insert", 1], ["Home", 1], ["PgUp", 1]], 460);
  addRow(105, [["Delete", 1], ["End", 1], ["PgDn", 1]], 460);
  add("Up", 490, 171, 27);
  add("Left", 460, 204, 27);
  add("Down", 490, 204, 27);
  add("Right", 520, 204, 27);

  addRow(72, [["NumLock", 1], ["NumDivide", 1], ["NumMultiply", 1], ["NumSubtract", 1]], 555, 21.5, 2);
  addRow(105, [["Num7", 1], ["Num8", 1], ["Num9", 1]], 555, 21.5, 2);
  add("NumAdd", 624, 105, 21.5, 56);
  addRow(138, [["Num4", 1], ["Num5", 1], ["Num6", 1]], 555, 21.5, 2);
  addRow(171, [["Num1", 1], ["Num2", 1], ["Num3", 1]], 555, 21.5, 2);
  add("NumEnter", 624, 171, 21.5, 60);
  add("Num0", 555, 204, 47.5, 27);
  add("NumDecimal", 602, 204, 21.5, 27);

  const redundantKeys = new Set(["Menu", "RCtrl", "NumDecimal", "End", "Insert"]);
  return keys.filter((key) => !redundantKeys.has(key.name));
})();

export const KEY_POSITION_OVERRIDES: Record<string, { left: number; top: number }> = {
  Esc: { left: 3.07692, top: 10.8745 },
  F1: { left: 13.287, top: 10.8745 },
  F2: { left: 19.1657, top: 10.8745 },
  F3: { left: 25.1376, top: 10.8745 },
  F4: { left: 30.7973, top: 10.8745 },
  F5: { left: 38.0888, top: 10.8745 },
  F6: { left: 43.8743, top: 10.8745 },
  F7: { left: 49.6879, top: 10.8745 },
  F8: { left: 55.5666, top: 10.8745 },
  F9: { left: 62.8861, top: 10.8745 },
  F10: { left: 68.639, top: 10.8745 },
  F11: { left: 74.4852, top: 10.8745 },
  F12: { left: 80.4852, top: 10.8745 },
  PgDn: { left: 93.014, top: 67.2747 },
  Grave: { left: 3.16783, top: 28.7307 },
  "1": { left: 9.07692, top: 28.7307 },
  "2": { left: 14.7413, top: 28.7307 },
  "3": { left: 20.7063, top: 28.7307 },
  "4": { left: 26.5524, top: 28.7307 },
  "5": { left: 32.3077, top: 28.7307 },
  "6": { left: 38.2448, top: 28.7307 },
  "7": { left: 44, top: 28.7307 },
  "8": { left: 49.6643, top: 28.7307 },
  "9": { left: 55.6294, top: 28.7307 },
  "0": { left: 61.4755, top: 28.7307 },
  Minus: { left: 67.2308, top: 28.7307 },
  Equals: { left: 73.1678, top: 28.7307 },
  Backspace: { left: 79.2308, top: 28.7307 },
  Delete: { left: 93.1958, top: 28.7307 },
  Tab: { left: 3.44056, top: 41.1321 },
  Q: { left: 12.2727, top: 41.1321 },
  W: { left: 17.6014, top: 41.1321 },
  E: { left: 23.5385, top: 41.1321 },
  R: { left: 29.3846, top: 41.1321 },
  T: { left: 35.2308, top: 41.1321 },
  Y: { left: 41.0769, top: 41.1321 },
  U: { left: 46.9231, top: 41.1321 },
  I: { left: 52.7692, top: 41.1321 },
  O: { left: 58.6154, top: 41.1321 },
  P: { left: 64.3077, top: 41.1321 },
  LBracket: { left: 70.1538, top: 41.1321 },
  RBracket: { left: 76, top: 41.1321 },
  Backslash: { left: 81.8462, top: 41.1321 },
  End: { left: 93.1958, top: 41.1321 },
  CapsLock: { left: 3.23077, top: 54.3568 },
  A: { left: 13.4755, top: 54.3568 },
  S: { left: 19.2308, top: 54.3568 },
  D: { left: 25.014, top: 54.3568 },
  F: { left: 31.042, top: 54.3568 },
  G: { left: 36.6154, top: 54.3568 },
  H: { left: 42.5524, top: 54.3568 },
  J: { left: 48.3077, top: 54.3568 },
  K: { left: 54.0629, top: 54.3568 },
  L: { left: 60, top: 54.3568 },
  Semicolon: { left: 65.7552, top: 54.3568 },
  Quote: { left: 71.5105, top: 54.3568 },
  Enter: { left: 77.6014, top: 54.3568 },
  LShift: { left: 3.23077, top: 67.2747 },
  Z: { left: 16.3986, top: 67.2747 },
  X: { left: 22.2448, top: 67.2747 },
  C: { left: 28, top: 67.2747 },
  V: { left: 33.6923, top: 67.2747 },
  B: { left: 39.6923, top: 67.2747 },
  N: { left: 45.4755, top: 67.2747 },
  M: { left: 51.2308, top: 67.2747 },
  Comma: { left: 56.8042, top: 67.2747 },
  Period: { left: 62.9231, top: 67.2747 },
  Slash: { left: 68.6154, top: 67.2747 },
  RShift: { left: 74.3077, top: 67.2747 },
  Up: { left: 85.944, top: 69.4498 },
  LCtrl: { left: 3.07692, top: 80.3222 },
  LWin: { left: 10.5524, top: 80.3222 },
  LAlt: { left: 17.5735, top: 80.3222 },
  Space: { left: 24.7777, top: 80.3222 },
  Fn: { left: 66.9581, top: 80.3222 },
  RAlt: { left: 61.1237, top: 80.3222 },
  Left: { left: 80.0115, top: 82.5375 },
  Down: { left: 85.8228, top: 82.5375 },
  Right: { left: 91.7084, top: 82.5375 },
  PgUp: { left: 93.1049, top: 54.3568 },
  RCtrl: { left: 72.986, top: 80.3222 }
};

export const KEY_WIDTH_SCALE_OVERRIDES: Record<string, number> = {
  Space: 0.935,
  RShift: 0.860
};
export const KEY_WIDTH_LEFT_ANCHOR = new Set<string>(["Space"]);

type EdgeShell = {
  left: number;
  top: number;
  right: number;
  bottom: number;
  edgeW: number;
  edgeH: number;
  color: Rgb;
};

export const DEFAULT_EDGE_LAYOUT_SCALE_X = 1.49;
export const EDGE_LAYOUT_SCALE_Y = 1.18;
export const DEFAULT_LIGHT_BLUR_PX = 1.2;
export const DEFAULT_LIGHT_THICKNESS_RATIO = 0.04;
export const FULL_EDGE_LAYOUT_SCALE_X = 1.18;
export const FULL_EDGE_LAYOUT_SCALE_Y = 1.2;
export const FULL_LIGHT_THICKNESS_RATIO = 0.06;
export const EDGE_THICKNESS_MIN_PCT = 0.18;
export const EDGE_THICKNESS_MAX_PCT = 0.86;
export const EDGE_OCCLUSION_PROBE_PCT = 0.3;
export const EDGE_OCCLUSION_ENABLED = false;
export const LIGHT_EDGE_INSET_PCT = 0.8;
export const KEY_BOX_WIDTH_SCALE = 1.08;
export const KEY_BOX_WIDTH_SCALE_OVERRIDES: Record<string, number> = { Space: 1 };

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const rgbToCss = (c: Rgb, a = 1) =>
  `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${clamp01(a)})`;

export const hexToRgb = (hex: string): Rgb => {
  const h = hex.replace("#", "");
  const value = h.length === 6 ? h : "ff1e2f";
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16)
  };
};

export const hsvToRgb = (h: number, s: number, v: number): Rgb => {
  const hh = ((h % 1) + 1) % 1 * 6;
  const i = Math.floor(hh);
  const f = hh - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  const [r, g, b] =
    i === 0 ? [v, t, p] :
    i === 1 ? [q, v, p] :
    i === 2 ? [p, v, t] :
    i === 3 ? [p, q, v] :
    i === 4 ? [t, p, v] : [v, p, q];
  return { r: r * 255, g: g * 255, b: b * 255 };
};

export const mulRgb = (c: Rgb, k: number): Rgb => ({ r: c.r * k, g: c.g * k, b: c.b * k });

export const normalizeHex = (value: string) => {
  const trimmed = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  if (/^[0-9a-fA-F]{6}$/.test(trimmed)) return `#${trimmed.toLowerCase()}`;
  return "#ff1e2f";
};

export const hash01 = (a: number, b: number) => {
  let x = (a * 1664525 + b * 1013904223) >>> 0;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822519) >>> 0;
  x ^= x >>> 13;
  return (x >>> 0) / 4294967295;
};

export function renderedKeyBoxRect(k: LayoutKey, offsets: Record<number, KeyOffset>): RenderKeyRectPct {
  const rect = renderedKeyRect(k, offsets);
  const boxWidthScale = k.usePositionOverride === false ? 1 : (KEY_BOX_WIDTH_SCALE_OVERRIDES[k.name] ?? KEY_BOX_WIDTH_SCALE);
  const baseWidth = rect.right - rect.left;
  const boxWidth = baseWidth * boxWidthScale;
  const boxLeft = rect.left - (boxWidth - baseWidth) / 2;
  return {
    left: boxLeft,
    top: rect.top,
    right: boxLeft + boxWidth,
    bottom: rect.bottom
  };
}

export function renderedKeyRect(k: LayoutKey, offsets: Record<number, KeyOffset>): RenderKeyRectPct {
  const custom = offsets[k.ledIndex] ?? { x: 0, y: 0 };
  const lockedPosition = FULL_KEYBOARD_LOCKED_POSITIONS[k.name];
  if (lockedPosition && k.usePositionOverride === false) {
    const [left, top] = lockedPosition;
    return {
      left: left + custom.x,
      top: top + custom.y,
      right: left + custom.x + ((k.x2 - k.x1) / 650) * 100,
      bottom: top + custom.y + ((k.y2 - k.y1) / 265) * 100
    };
  }
  const override = k.usePositionOverride === false ? undefined : KEY_POSITION_OVERRIDES[k.name];
  const baseLeft = override ? override.left : (k.x1 / 650) * 100;
  const baseTop = override ? override.top : (k.y1 / 265) * 100;
  const ny = k.y1 / 265;
  const perspectiveGrow = k.usePositionOverride === false ? 1 : 1 + Math.max(0, ny - 0.45) * 0.2;
  const widthScale = k.usePositionOverride === false ? 1 : (KEY_WIDTH_SCALE_OVERRIDES[k.name] ?? 1);
  const widthPct = (((k.x2 - k.x1) / 650) * 100) * perspectiveGrow * widthScale;
  const heightPct = (((k.y2 - k.y1) / 265) * 100) * (k.usePositionOverride === false ? 1 : 1 + Math.max(0, ny - 0.55) * 0.08);
  const baseWidthPct = (((k.x2 - k.x1) / 650) * 100) * perspectiveGrow;
  const left = baseLeft + custom.x + (k.usePositionOverride !== false && KEY_WIDTH_LEFT_ANCHOR.has(k.name) ? 0 : (baseWidthPct - widthPct) / 2);
  const top = baseTop + custom.y;
  return { left, top, right: left + widthPct, bottom: top + heightPct };
}

export function buildEdgeLightSegments(
  keys: LayoutKey[],
  offsets: Record<number, KeyOffset>,
  colorAt: (k: LayoutKey) => Rgb,
  edgeLayoutScaleX: number,
  edgeLayoutScaleY: number,
  edgeThicknessRatio: number
): EdgeLightSeg[] {
  const shells: EdgeShell[] = [];
  const subtractIntervals = (baseStart: number, baseEnd: number, blockers: Array<[number, number]>) => {
    if (baseEnd <= baseStart) return [] as Array<[number, number]>;
    if (blockers.length === 0) return [[baseStart, baseEnd]] as Array<[number, number]>;
    const merged = blockers
      .map(([s, e]) => [Math.max(baseStart, s), Math.min(baseEnd, e)] as [number, number])
      .filter(([s, e]) => e > s)
      .sort((a, b) => a[0] - b[0]);
    if (merged.length === 0) return [[baseStart, baseEnd]] as Array<[number, number]>;
    const out: Array<[number, number]> = [];
    let cursor = baseStart;
    for (const [s, e] of merged) {
      if (s > cursor) out.push([cursor, s]);
      cursor = Math.max(cursor, e);
      if (cursor >= baseEnd) break;
    }
    if (cursor < baseEnd) out.push([cursor, baseEnd]);
    return out;
  };

  const segments: EdgeLightSeg[] = [];
  for (const k of keys) {
    const rect = renderedKeyBoxRect(k, offsets);
    const keyW = rect.right - rect.left;
    const keyH = rect.bottom - rect.top;
    if (keyW <= 0 || keyH <= 0) continue;

    const shellW = keyW * edgeLayoutScaleX;
    const shellH = keyH * edgeLayoutScaleY;
    const shellLeft = rect.left - (shellW - keyW) / 2;
    const shellTop = rect.top - (shellH - keyH) / 2;
    const shellRight = shellLeft + shellW;
    const shellBottom = shellTop + shellH;

    const edgeW = Math.max(
      EDGE_THICKNESS_MIN_PCT,
      Math.min(EDGE_THICKNESS_MAX_PCT, shellW * edgeThicknessRatio)
    );
    const edgeH = Math.max(
      EDGE_THICKNESS_MIN_PCT,
      Math.min(EDGE_THICKNESS_MAX_PCT, shellH * edgeThicknessRatio)
    );
    shells.push({
      left: shellLeft,
      top: shellTop,
      right: shellRight,
      bottom: shellBottom,
      edgeW,
      edgeH,
      color: colorAt(k)
    });
  }

  for (const shell of shells) {
    const { left, top, right, bottom, edgeW, edgeH, color } = shell;
    const blockersTop: Array<[number, number]> = [];
    const blockersBottom: Array<[number, number]> = [];
    const blockersLeft: Array<[number, number]> = [];
    const blockersRight: Array<[number, number]> = [];
    if (EDGE_OCCLUSION_ENABLED) {
      for (const other of shells) {
        if (other === shell) continue;
        const horizontalOverlap: [number, number] = [Math.max(left, other.left), Math.min(right, other.right)];
        const verticalOverlap: [number, number] = [Math.max(top, other.top), Math.min(bottom, other.bottom)];

        const isNearTop = other.bottom >= top - EDGE_OCCLUSION_PROBE_PCT && other.top <= top + edgeH;
        if (isNearTop && horizontalOverlap[1] > horizontalOverlap[0]) blockersTop.push(horizontalOverlap);

        const isNearBottom = other.top <= bottom + EDGE_OCCLUSION_PROBE_PCT && other.bottom >= bottom - edgeH;
        if (isNearBottom && horizontalOverlap[1] > horizontalOverlap[0]) blockersBottom.push(horizontalOverlap);

        const isNearLeft = other.right >= left - EDGE_OCCLUSION_PROBE_PCT && other.left <= left + edgeW;
        if (isNearLeft && verticalOverlap[1] > verticalOverlap[0]) blockersLeft.push(verticalOverlap);

        const isNearRight = other.left <= right + EDGE_OCCLUSION_PROBE_PCT && other.right >= right - edgeW;
        if (isNearRight && verticalOverlap[1] > verticalOverlap[0]) blockersRight.push(verticalOverlap);
      }
    }

    for (const [x1, x2] of subtractIntervals(left, right, blockersTop)) {
      segments.push({ x: x1, y: top, w: x2 - x1, h: edgeH, color });
    }
    for (const [x1, x2] of subtractIntervals(left, right, blockersBottom)) {
      segments.push({ x: x1, y: bottom - edgeH, w: x2 - x1, h: edgeH, color });
    }
    const verticalInnerTop = top + edgeH;
    const verticalInnerBottom = bottom - edgeH;
    for (const [y1, y2] of subtractIntervals(verticalInnerTop, verticalInnerBottom, blockersLeft)) {
      segments.push({ x: left, y: y1, w: edgeW, h: y2 - y1, color });
    }
    for (const [y1, y2] of subtractIntervals(verticalInnerTop, verticalInnerBottom, blockersRight)) {
      segments.push({ x: right - edgeW, y: y1, w: edgeW, h: y2 - y1, color });
    }
  }
  return segments;
}
