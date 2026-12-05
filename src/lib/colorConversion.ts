export type ParsedInputFormat = "hex" | "rgb" | "hsl" | "picker" | "sample";

export interface ConvertedColor {
  r: number;
  g: number;
  b: number;
  hex: string;
  rgb: string;
  hsl: string;
  hsv: string;
  cmyk: string;
  oklch: string;
  isLightColor: boolean;
  inputFormat: ParsedInputFormat;
}

export interface ColorFormatRow {
  id: "hex" | "rgb" | "hsl" | "hsv" | "cmyk" | "oklch";
  label: string;
  value: string;
  cssVarName: string;
  note?: string;
}

export const SAMPLE_HEX = "#5846F6";

function cleanDecimal(val: number, decimals = 1): number {
  const factor = Math.pow(10, decimals);
  const rounded = Math.round(val * factor) / factor;
  return rounded === 0 ? 0 : rounded;
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${clamp(r).toString(16).padStart(2, "0")}${clamp(g)
    .toString(16)
    .padStart(2, "0")}${clamp(b).toString(16).padStart(2, "0")}`.toUpperCase();
}

function hslToRgb(hDeg: number, sPct: number, lPct: number): { r: number; g: number; b: number } {
  const h = (((hDeg % 360) + 360) % 360) / 360;
  const s = Math.max(0, Math.min(100, sPct)) / 100;
  const l = Math.max(0, Math.min(100, lPct)) / 100;

  if (s === 0) {
    const val = Math.round(l * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

/**
 * Parses a pasted/typed color string.
 * Supports:
 *  - HEX with or without '#' (3-digit or 6-digit)
 *  - rgb(...) / rgba(...) or comma-separated "r, g, b"
 *  - hsl(...) / hsla(...)
 */
export function parseColorInput(
  rawInput: string
): { r: number; g: number; b: number; inputFormat: "hex" | "rgb" | "hsl" } | null {
  const input = rawInput.trim();
  if (!input) return null;

  // 1. HEX (with or without #, 3 or 6 chars)
  const hexCandidate = input.startsWith("#") ? input.slice(1) : input;
  if (/^[0-9A-Fa-f]{3}$/.test(hexCandidate)) {
    const r = parseInt(hexCandidate[0] + hexCandidate[0], 16);
    const g = parseInt(hexCandidate[1] + hexCandidate[1], 16);
    const b = parseInt(hexCandidate[2] + hexCandidate[2], 16);
    return { r, g, b, inputFormat: "hex" };
  }
  if (/^[0-9A-Fa-f]{6}$/.test(hexCandidate)) {
    const num = parseInt(hexCandidate, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
      inputFormat: "hex",
    };
  }

  // 2. RGB / RGBA
  const rgbMatch = input.match(
    /^rgba?\(\s*([0-9]{1,3})\s*[,\s]\s*([0-9]{1,3})\s*[,\s]\s*([0-9]{1,3})(?:\s*[,/]\s*[0-9.]+%?)?\s*\)$/i
  );
  const plainRgbMatch = input.match(/^([0-9]{1,3})\s*,\s*([0-9]{1,3})\s*,\s*([0-9]{1,3})$/);
  const matchedRgb = rgbMatch || plainRgbMatch;
  if (matchedRgb) {
    const r = Number(matchedRgb[1]);
    const g = Number(matchedRgb[2]);
    const b = Number(matchedRgb[3]);
    if (
      Number.isInteger(r) &&
      Number.isInteger(g) &&
      Number.isInteger(b) &&
      r >= 0 &&
      r <= 255 &&
      g >= 0 &&
      g <= 255 &&
      b >= 0 &&
      b <= 255
    ) {
      return { r, g, b, inputFormat: "rgb" };
    }
    return null;
  }

  // 3. HSL / HSLA
  const hslMatch = input.match(
    /^hsla?\(\s*(-?[0-9]+(?:\.[0-9]+)?)(?:deg)?\s*[,\s]\s*([0-9]+(?:\.[0-9]+)?)%?\s*[,\s]\s*([0-9]+(?:\.[0-9]+)?)%?(?:\s*[,/]\s*[0-9.]+%?)?\s*\)$/i
  );
  if (hslMatch) {
    const h = Number(hslMatch[1]);
    const s = Number(hslMatch[2]);
    const l = Number(hslMatch[3]);
    if (
      Number.isFinite(h) &&
      Number.isFinite(s) &&
      Number.isFinite(l) &&
      s >= 0 &&
      s <= 100 &&
      l >= 0 &&
      l <= 100
    ) {
      const { r, g, b } = hslToRgb(h, s, l);
      return { r, g, b, inputFormat: "hsl" };
    }
    return null;
  }

  return null;
}

/**
 * Converts sRGB (0..255) into HEX, RGB, HSL, HSV, CMYK, and OKLCH
 */
export function convertFromRgb(
  r: number,
  g: number,
  b: number,
  inputFormat: ParsedInputFormat = "hex"
): ConvertedColor {
  const R = Math.max(0, Math.min(255, Math.round(r)));
  const G = Math.max(0, Math.min(255, Math.round(g)));
  const B = Math.max(0, Math.min(255, Math.round(b)));

  const hex = rgbToHex(R, G, B);
  const rgb = `rgb(${R}, ${G}, ${B})`;

  const rn = R / 255;
  const gn = G / 255;
  const bn = B / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  // Hue shared between HSL and HSV
  let hue = 0;
  if (delta !== 0) {
    if (max === rn) {
      hue = ((gn - bn) / delta) % 6;
    } else if (max === gn) {
      hue = (bn - rn) / delta + 2;
    } else {
      hue = (rn - gn) / delta + 4;
    }
    hue *= 60;
    if (hue < 0) hue += 360;
  }

  // HSL (one decimal)
  const l = (max + min) / 2;
  const sHsl = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  const hsl = `hsl(${cleanDecimal(hue, 1)}, ${cleanDecimal(
    sHsl * 100,
    1
  )}%, ${cleanDecimal(l * 100, 1)}%)`;

  // HSV / HSB (one decimal)
  const v = max;
  const sHsv = max === 0 ? 0 : delta / max;
  const hsv = `hsv(${cleanDecimal(hue, 1)}, ${cleanDecimal(
    sHsv * 100,
    1
  )}%, ${cleanDecimal(v * 100, 1)}%)`;

  // CMYK (whole percents)
  const k = 1 - max;
  let cmyk = "cmyk(0%, 0%, 0%, 100%)";
  if (k < 1) {
    const cPct = Math.round(((1 - rn - k) / (1 - k)) * 100);
    const mPct = Math.round(((1 - gn - k) / (1 - k)) * 100);
    const yPct = Math.round(((1 - bn - k) / (1 - k)) * 100);
    const kPct = Math.round(k * 100);
    cmyk = `cmyk(${cPct}%, ${mPct}%, ${yPct}%, ${kPct}%)`;
  }

  // OKLCH (sRGB -> Linear sRGB -> LMS -> OKLab -> OKLCH)
  const toLinear = (c: number) =>
    c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  const rl = toLinear(rn);
  const gl = toLinear(gn);
  const bl = toLinear(bn);

  const lmsL = 0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl;
  const lmsM = 0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl;
  const lmsS = 0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl;

  const lRoot = Math.cbrt(lmsL);
  const mRoot = Math.cbrt(lmsM);
  const sRoot = Math.cbrt(lmsS);

  const okL = 0.2104542553 * lRoot + 0.7936177850 * mRoot - 0.0040720468 * sRoot;
  const okA = 1.9779984951 * lRoot - 2.4285922050 * mRoot + 0.4505937099 * sRoot;
  const okB = 0.0259040371 * lRoot + 0.7827717662 * mRoot - 0.8086757660 * sRoot;

  const okC = Math.sqrt(okA * okA + okB * okB);
  const okHRad = Math.atan2(okB, okA);
  const okH = okC < 0.0001 ? 0 : ((okHRad * 180) / Math.PI + 360) % 360;

  const oklch = `oklch(${cleanDecimal(okL, 2)} ${cleanDecimal(okC, 2)} ${cleanDecimal(
    okH,
    1
  )})`;

  // Simple WCAG relative luminance check for readable label text inside large swatch
  const luminance = 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
  const isLightColor = luminance > 0.36;

  return {
    r: R,
    g: G,
    b: B,
    hex,
    rgb,
    hsl,
    hsv,
    cmyk,
    oklch,
    isLightColor,
    inputFormat,
  };
}

export function buildFormatRows(color: ConvertedColor): ColorFormatRow[] {
  return [
    { id: "hex", label: "HEX", value: color.hex, cssVarName: "--color-hex" },
    { id: "rgb", label: "RGB", value: color.rgb, cssVarName: "--color-rgb" },
    { id: "hsl", label: "HSL", value: color.hsl, cssVarName: "--color-hsl" },
    { id: "hsv", label: "HSV", value: color.hsv, cssVarName: "--color-hsv" },
    {
      id: "cmyk",
      label: "CMYK",
      value: color.cmyk,
      cssVarName: "--color-cmyk",
      note: "CMYK is an approximation for print. Check it with your printer.",
    },
    { id: "oklch", label: "OKLCH", value: color.oklch, cssVarName: "--color-oklch" },
  ];
}

export function buildCssVariablesBlock(rows: ColorFormatRow[]): string {
  const decls = rows.map((row) => `  ${row.cssVarName}: ${row.value};`).join("\n");
  return `:root {\n${decls}\n}`;
}

export function buildAllValuesText(rows: ColorFormatRow[]): string {
  return rows.map((row) => `${row.label}: ${row.value}`).join("\n");
}
