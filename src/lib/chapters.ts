export type ChapterId = 'hero' | 'work' | 'roadmap' | 'stack' | 'contact' | 'footer';

export interface ChapterPalette {
  readonly id: ChapterId;
  readonly bg: string;
  readonly surface: string;
  readonly fg: string;
  readonly fg2: string;
  readonly fg3: string;
  readonly rule: string;
  readonly barAccent: string;
}

export interface ChapterNavEntry {
  readonly id: Exclude<ChapterId, 'footer'>;
  readonly index: string;
  readonly label: string;
  readonly href: string;
}

export const CHAPTER_NAV: readonly ChapterNavEntry[] = [
  { id: 'hero', index: '01', label: 'HERO', href: '#top' },
  { id: 'work', index: '02', label: 'WORK', href: '#work' },
  { id: 'roadmap', index: '03', label: 'ROADMAP', href: '#roadmap' },
  { id: 'stack', index: '04', label: 'STACK', href: '#stack' },
  { id: 'contact', index: '05', label: 'CONTACT', href: '#contact' },
];

export const CHAPTER_PALETTES: Record<ChapterId, ChapterPalette> = {
  hero: {
    id: 'hero',
    bg: '#0B0B0C',
    surface: '#121214',
    fg: '#EDEBE4',
    fg2: '#A9A79F',
    fg3: '#6E6D67',
    rule: '#26262A',
    barAccent: '#FF5A1F',
  },
  work: {
    id: 'work',
    bg: '#0F1012',
    surface: '#15161A',
    fg: '#EDEBE4',
    fg2: '#A9A79F',
    fg3: '#6E6D67',
    rule: '#26262A',
    barAccent: '#FF5A1F',
  },
  roadmap: {
    id: 'roadmap',
    bg: '#0C1511',
    surface: '#111D18',
    fg: '#EDEBE4',
    fg2: '#A9A79F',
    fg3: '#6E6D67',
    rule: '#1F2E27',
    barAccent: '#FF5A1F',
  },
  stack: {
    id: 'stack',
    bg: '#14100D',
    surface: '#1B1612',
    fg: '#EDEBE4',
    fg2: '#A9A79F',
    fg3: '#6E6D67',
    rule: '#2C241D',
    barAccent: '#FF5A1F',
  },
  contact: {
    id: 'contact',
    bg: '#FF5A1F',
    surface: '#E64E17',
    fg: '#0B0B0C',
    fg2: '#0B0B0C',
    fg3: '#0B0B0C',
    rule: '#0B0B0C',
    barAccent: '#0B0B0C',
  },
  footer: {
    id: 'footer',
    bg: '#0B0B0C',
    surface: '#121214',
    fg: '#EDEBE4',
    fg2: '#A9A79F',
    fg3: '#6E6D67',
    rule: '#26262A',
    barAccent: '#FF5A1F',
  },
};

type Oklab = readonly [number, number, number];

function srgbToLinear(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c: number): number {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

function hexToRgb(hex: string): readonly [number, number, number] {
  const num = parseInt(hex.slice(1), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0');
  return `#${clamp(r)}${clamp(g)}${clamp(b)}`;
}

function hexToOklab(hex: string): Oklab {
  const [r8, g8, b8] = hexToRgb(hex);
  const r = srgbToLinear(r8);
  const g = srgbToLinear(g8);
  const b = srgbToLinear(b8);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToHex(lab: Oklab): string {
  const [L, a, b] = lab;
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  const r = linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) * 255;
  const g = linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) * 255;
  const bl = linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s) * 255;
  return rgbToHex(r, g, bl);
}

const labCache = new Map<string, Oklab>();
function cachedLab(hex: string): Oklab {
  let found = labCache.get(hex);
  if (!found) {
    found = hexToOklab(hex);
    labCache.set(hex, found);
  }
  return found;
}

export function mixOklab(hexA: string, hexB: string, t: number): string {
  if (t <= 0) return hexA;
  if (t >= 1) return hexB;
  const a = cachedLab(hexA);
  const b = cachedLab(hexB);
  return oklabToHex([
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]);
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return (
    0.2126 * srgbToLinear(r) +
    0.7152 * srgbToLinear(g) +
    0.0722 * srgbToLinear(b)
  );
}

function isDarkHex(hex: string): boolean {
  return relativeLuminance(hex) < 0.179;
}

function mixContrastSafeForeground(
  fgStart: string,
  fgEnd: string,
  bgMid: string,
  t: number,
): string {
  const startDark = isDarkHex(fgStart);
  const endDark = isDarkHex(fgEnd);
  if (startDark === endDark) {
    return mixOklab(fgStart, fgEnd, t);
  }

  const bgIsDark = isDarkHex(bgMid);
  if (!startDark && endDark) {
    if (bgIsDark) {
      return mixOklab(fgStart, '#FFFFFF', Math.min(1, t));
    }
    return mixOklab('#000000', fgEnd, Math.min(1, t));
  }

  if (!bgIsDark) {
    return mixOklab(fgStart, '#000000', Math.min(1, t));
  }
  return mixOklab('#FFFFFF', fgEnd, Math.min(1, t));
}

export function interpolatePalette(
  from: ChapterPalette,
  to: ChapterPalette,
  t: number,
): ChapterPalette {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped <= 0) return from;
  if (clamped >= 1) return to;

  const bg = mixOklab(from.bg, to.bg, clamped);
  return {
    id: clamped < 0.5 ? from.id : to.id,
    bg,
    surface: mixOklab(from.surface, to.surface, clamped),
    fg: mixContrastSafeForeground(from.fg, to.fg, bg, clamped),
    fg2: mixContrastSafeForeground(from.fg2, to.fg2, bg, clamped),
    fg3: mixOklab(from.fg3, to.fg3, clamped),
    rule: mixOklab(from.rule, to.rule, clamped),
    barAccent: mixContrastSafeForeground(from.barAccent, to.barAccent, bg, clamped),
  };
}
