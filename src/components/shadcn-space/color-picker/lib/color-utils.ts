// Shared color math for the color picker components. HSVA is the working
// model because the saturation area maps directly to S (x) and V (y).

export type Hsva = { h: number; s: number; v: number; a: number };
export type Rgba = { r: number; g: number; b: number; a: number };
export type Hsla = { h: number; s: number; l: number; a: number };

export type Oklch = { l: number; c: number; h: number; a: number };

export type ColorFormat = "hex" | "rgb" | "hsl" | "hsb" | "oklch";

export const COLOR_FORMATS: { value: ColorFormat; label: string }[] = [
  { value: "hex", label: "HEX" },
  { value: "rgb", label: "RGB" },
  { value: "hsl", label: "HSL" },
  { value: "hsb", label: "HSB" },
  { value: "oklch", label: "OKLCH" },
];

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const round = (value: number, digits = 0) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

export function hsvaToRgba({ h, s, v, a }: Hsva): Rgba {
  const sat = s / 100;
  const val = v / 100;
  const k = (n: number) => (n + h / 60) % 6;
  const f = (n: number) =>
    val - val * sat * Math.max(0, Math.min(k(n), 4 - k(n), 1));
  return {
    r: Math.round(f(5) * 255),
    g: Math.round(f(3) * 255),
    b: Math.round(f(1) * 255),
    a,
  };
}

export function rgbaToHsva({ r, g, b, a }: Rgba): Hsva {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const delta = max - Math.min(rn, gn, bn);

  let h = 0;
  if (delta) {
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
  }
  h = (h * 60 + 360) % 360;

  return {
    h,
    s: max ? (delta / max) * 100 : 0,
    v: max * 100,
    a,
  };
}

export function hsvaToHsla({ h, s, v, a }: Hsva): Hsla {
  const sat = s / 100;
  const val = v / 100;
  const l = val * (1 - sat / 2);
  const sl = l === 0 || l === 1 ? 0 : (val - l) / Math.min(l, 1 - l);
  return { h, s: sl * 100, l: l * 100, a };
}

export function hslaToHsva({ h, s, l, a }: Hsla): Hsva {
  const sat = s / 100;
  const light = l / 100;
  const v = light + sat * Math.min(light, 1 - light);
  return { h, s: v ? 2 * (1 - light / v) * 100 : 0, v: v * 100, a };
}

const toHexPair = (value: number) =>
  Math.round(value).toString(16).padStart(2, "0");

export function hsvaToHex(color: Hsva, withAlpha = false) {
  const { r, g, b, a } = hsvaToRgba(color);
  const hex = `#${toHexPair(r)}${toHexPair(g)}${toHexPair(b)}`;
  return (withAlpha && a < 1 ? hex + toHexPair(a * 255) : hex).toUpperCase();
}

export function hexToHsva(input: string): Hsva | null {
  let hex = input.trim().replace(/^#/, "");
  if (![3, 4, 6, 8].includes(hex.length) || /[^0-9a-f]/i.test(hex)) {
    return null;
  }
  if (hex.length <= 4) {
    hex = hex
      .split("")
      .map((char) => char + char)
      .join("");
  }
  const value = (index: number) => parseInt(hex.slice(index, index + 2), 16);
  return rgbaToHsva({
    r: value(0),
    g: value(2),
    b: value(4),
    a: hex.length === 8 ? round(value(6) / 255, 2) : 1,
  });
}

// OKLCH conversions based on OKLab. l is 0 to 1, c is 0 to about 0.37,
// h is in degrees.
const toLinear = (channel: number) => {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const fromLinear = (channel: number) =>
  255 *
  (channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055);

export function rgbaToOklch({ r, g, b, a }: Rgba): Oklch {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const c = Math.sqrt(A * A + B * B);
  const h = c < 0.0001 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  return { l: L, c, h, a };
}

// Linear sRGB channels for an OKLCH color, may fall outside 0 to 1
function oklchToLinearRgb({ l: L, c, h }: Oklch) {
  const A = c * Math.cos((h * Math.PI) / 180);
  const B = c * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const inGamut = (channels: number[]) =>
  channels.every((value) => value >= -0.0001 && value <= 1.0001);

// Colors outside sRGB keep their lightness and hue and lose chroma
// until they fit the screen
export function oklchToRgba(color: Oklch): Rgba {
  let target = { ...color, l: clamp(color.l), c: Math.max(0, color.c) };
  if (!inGamut(oklchToLinearRgb(target))) {
    let low = 0;
    let high = target.c;
    for (let step = 0; step < 20; step++) {
      const mid = (low + high) / 2;
      if (inGamut(oklchToLinearRgb({ ...target, c: mid }))) low = mid;
      else high = mid;
    }
    target = { ...target, c: low };
  }
  const [r, g, b] = oklchToLinearRgb(target).map((value) =>
    Math.round(clamp(fromLinear(clamp(value)), 0, 255)),
  );
  return { r, g, b, a: color.a };
}

export const hsvaToOklch = (color: Hsva) => rgbaToOklch(hsvaToRgba(color));

export const oklchToHsva = (color: Oklch) => rgbaToHsva(oklchToRgba(color));

// Accepts hex, rgb(), rgba(), hsl(), hsla() and oklch() strings
export function parseColor(input: string): Hsva | null {
  const value = input.trim().toLowerCase();
  if (value.startsWith("#") || /^[0-9a-f]{3,8}$/.test(value)) {
    return hexToHsva(value);
  }

  const match = value.match(/^(rgba?|hsla?|oklch)\((.+)\)$/);
  if (!match) return null;

  const parts = match[2]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map((part) => parseFloat(part));
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;

  const alphaPart = match[2].split(/[\s,/]+/).filter(Boolean)[3];
  const alpha =
    alphaPart === undefined
      ? 1
      : clamp(alphaPart.endsWith("%") ? parts[3] / 100 : parts[3]);

  if (match[1] === "oklch") {
    const lightness = match[2].split(/[\s,/]+/).filter(Boolean)[0];
    return oklchToHsva({
      l: lightness.endsWith("%") ? parts[0] / 100 : parts[0],
      c: parts[1],
      h: parts[2],
      a: alpha,
    });
  }

  if (match[1].startsWith("rgb")) {
    return rgbaToHsva({
      r: clamp(parts[0], 0, 255),
      g: clamp(parts[1], 0, 255),
      b: clamp(parts[2], 0, 255),
      a: alpha,
    });
  }

  return hslaToHsva({
    h: ((parts[0] % 360) + 360) % 360,
    s: clamp(parts[1], 0, 100),
    l: clamp(parts[2], 0, 100),
    a: alpha,
  });
}

export function formatColor(color: Hsva, format: ColorFormat | "css") {
  const alpha = round(color.a, 2);
  switch (format) {
    case "hex":
      return hsvaToHex(color);
    case "rgb": {
      const { r, g, b } = hsvaToRgba(color);
      return `rgb(${r}, ${g}, ${b})`;
    }
    case "hsl": {
      const { h, s, l } = hsvaToHsla(color);
      return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
    }
    case "hsb":
      return `hsb(${Math.round(color.h)}, ${Math.round(color.s)}%, ${Math.round(color.v)}%)`;
    case "oklch": {
      const { l, c, h } = hsvaToOklch(color);
      const base = `${round(l * 100, 1)}% ${round(c, 3)} ${round(h, 1)}`;
      return alpha < 1 ? `oklch(${base} / ${alpha})` : `oklch(${base})`;
    }
    case "css": {
      const { r, g, b } = hsvaToRgba(color);
      return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
    }
  }
}

// CSS color string for inline styles, includes alpha
export const toCss = (color: Hsva) => formatColor(color, "css");

// Channel values shown in the per-format number inputs
export function getChannels(color: Hsva, format: Exclude<ColorFormat, "hex">) {
  if (format === "rgb") {
    const { r, g, b } = hsvaToRgba(color);
    return [r, g, b];
  }
  if (format === "hsl") {
    const { h, s, l } = hsvaToHsla(color);
    return [Math.round(h), Math.round(s), Math.round(l)];
  }
  if (format === "oklch") {
    const { l, c, h } = hsvaToOklch(color);
    return [round(l * 100, 1), round(c, 3), Math.round(h)];
  }
  return [Math.round(color.h), Math.round(color.s), Math.round(color.v)];
}

export const CHANNEL_META: Record<
  Exclude<ColorFormat, "hex">,
  {
    labels: [string, string, string];
    max: [number, number, number];
    step?: [number, number, number];
  }
> = {
  rgb: { labels: ["R", "G", "B"], max: [255, 255, 255] },
  hsl: { labels: ["H", "S", "L"], max: [360, 100, 100] },
  hsb: { labels: ["H", "S", "B"], max: [360, 100, 100] },
  oklch: { labels: ["L", "C", "H"], max: [100, 0.4, 360], step: [1, 0.01, 1] },
};

export function setChannel(
  color: Hsva,
  format: Exclude<ColorFormat, "hex">,
  index: number,
  next: number,
): Hsva {
  const channels = getChannels(color, format);
  channels[index] = clamp(next, 0, CHANNEL_META[format].max[index]);
  const [x, y, z] = channels;
  if (format === "rgb") return rgbaToHsva({ r: x, g: y, b: z, a: color.a });
  if (format === "hsl") return hslaToHsva({ h: x, s: y, l: z, a: color.a });
  if (format === "oklch") return oklchToHsva({ l: x / 100, c: y, h: z, a: color.a });
  return { h: x, s: y, v: z, a: color.a };
}

// WCAG relative luminance and contrast ratio
export function luminance(color: Hsva) {
  const { r, g, b } = hsvaToRgba(color);
  const linear = (channel: number) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

export function contrastRatio(a: Hsva, b: Hsva) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// Pick black or white text for readable labels on top of a swatch
export const isLightColor = (color: Hsva) => luminance(color) > 0.4;

export const isSameColor = (a: Hsva, b: Hsva) =>
  hsvaToHex(a, true) === hsvaToHex(b, true);
