export interface ColorTheme {
  id: string;
  name: string;
  description: string;
  previewColor: string;
  // Tailwind classes or hex styles
  primaryBg: string;
  primaryHoverBg: string;
  primaryText: string;
  primaryLightText: string;
  accentBgLight: string;
  accentBgSubtle: string;
  accentBorder: string;
  accentBorderLight: string;
  accentRing: string;
  accentRingLight: string;
  glowBlur1: string;
  glowBlur2: string;
  cardHoverShadow: string;
  selection: string;
  heroBg: string;
}

export const COLOR_THEMES: Record<string, ColorTheme> = {
  emerald: {
    id: 'emerald',
    name: 'Emerald Sage',
    description: 'Refined forest green & sage — modern, collegiate & fresh',
    previewColor: '#059669',
    primaryBg: 'bg-emerald-600',
    primaryHoverBg: 'hover:bg-emerald-700',
    primaryText: 'text-emerald-400',
    primaryLightText: 'text-emerald-300',
    accentBgLight: 'bg-emerald-950/40',
    accentBgSubtle: 'bg-emerald-950/30',
    accentBorder: 'border-emerald-800',
    accentBorderLight: 'border-emerald-900',
    accentRing: 'border-emerald-800',
    accentRingLight: 'border-emerald-800/40',
    glowBlur1: 'bg-emerald-400',
    glowBlur2: 'bg-emerald-300',
    cardHoverShadow: 'hover:shadow-[0_20px_50px_-12px_rgba(5,150,105,0.35)] hover:border-emerald-800',
    selection: 'selection:bg-emerald-800 selection:text-emerald-50',
    heroBg: 'bg-emerald-950/50',
  },
  indigo: {
    id: 'indigo',
    name: 'Royal Indigo',
    description: 'Deep royal blue & indigo — bold, technical & sharp',
    previewColor: '#4f46e5',
    primaryBg: 'bg-indigo-600',
    primaryHoverBg: 'hover:bg-indigo-700',
    primaryText: 'text-indigo-400',
    primaryLightText: 'text-indigo-300',
    accentBgLight: 'bg-indigo-950/40',
    accentBgSubtle: 'bg-indigo-950/30',
    accentBorder: 'border-indigo-800',
    accentBorderLight: 'border-indigo-900',
    accentRing: 'border-indigo-800',
    accentRingLight: 'border-indigo-800/40',
    glowBlur1: 'bg-indigo-400',
    glowBlur2: 'bg-indigo-300',
    cardHoverShadow: 'hover:shadow-[0_20px_50px_-12px_rgba(79,70,229,0.35)] hover:border-indigo-800',
    selection: 'selection:bg-indigo-800 selection:text-indigo-50',
    heroBg: 'bg-indigo-950/50',
  },
  amber: {
    id: 'amber',
    name: 'Warm Bronze',
    description: 'Artisanal warm amber & bronze — grounded and distinguished',
    previewColor: '#d97706',
    primaryBg: 'bg-amber-600',
    primaryHoverBg: 'hover:bg-amber-700',
    primaryText: 'text-amber-400',
    primaryLightText: 'text-amber-300',
    accentBgLight: 'bg-amber-950/40',
    accentBgSubtle: 'bg-amber-950/30',
    accentBorder: 'border-amber-800',
    accentBorderLight: 'border-amber-900',
    accentRing: 'border-amber-800',
    accentRingLight: 'border-amber-800/40',
    glowBlur1: 'bg-amber-400',
    glowBlur2: 'bg-amber-300',
    cardHoverShadow: 'hover:shadow-[0_20px_50px_-12px_rgba(217,119,6,0.35)] hover:border-amber-800',
    selection: 'selection:bg-amber-800 selection:text-amber-50',
    heroBg: 'bg-amber-950/50',
  },
  rose: {
    id: 'rose',
    name: 'Crimson Rose',
    description: 'Vibrant crimson & coral rose — energetic and memorable',
    previewColor: '#e11d48',
    primaryBg: 'bg-rose-600',
    primaryHoverBg: 'hover:bg-rose-700',
    primaryText: 'text-rose-400',
    primaryLightText: 'text-rose-300',
    accentBgLight: 'bg-rose-950/40',
    accentBgSubtle: 'bg-rose-950/30',
    accentBorder: 'border-rose-800',
    accentBorderLight: 'border-rose-900',
    accentRing: 'border-rose-800',
    accentRingLight: 'border-rose-800/40',
    glowBlur1: 'bg-rose-400',
    glowBlur2: 'bg-rose-300',
    cardHoverShadow: 'hover:shadow-[0_20px_50px_-12px_rgba(225,29,72,0.35)] hover:border-rose-800',
    selection: 'selection:bg-rose-800 selection:text-rose-50',
    heroBg: 'bg-rose-950/50',
  },
  slate: {
    id: 'slate',
    name: 'Graphite Slate',
    description: 'Monochromatic obsidian & slate — ultra-minimal and restrained',
    previewColor: '#94a3b8',
    primaryBg: 'bg-slate-600',
    primaryHoverBg: 'hover:bg-slate-500',
    primaryText: 'text-slate-400',
    primaryLightText: 'text-slate-300',
    accentBgLight: 'bg-slate-900/60',
    accentBgSubtle: 'bg-slate-950/40',
    accentBorder: 'border-slate-700',
    accentBorderLight: 'border-slate-800',
    accentRing: 'border-slate-700',
    accentRingLight: 'border-slate-800/40',
    glowBlur1: 'bg-slate-400',
    glowBlur2: 'bg-slate-300',
    cardHoverShadow: 'hover:shadow-[0_20px_50px_-12px_rgba(15,23,42,0.35)] hover:border-slate-700',
    selection: 'selection:bg-slate-800 selection:text-slate-50',
    heroBg: 'bg-slate-900/40',
  },
  sky: {
    id: 'sky',
    name: 'Original Sky Blue',
    description: 'Your previous original sky blue palette for comparison',
    previewColor: '#0284c7',
    primaryBg: 'bg-sky-600',
    primaryHoverBg: 'hover:bg-sky-700',
    primaryText: 'text-sky-400',
    primaryLightText: 'text-sky-300',
    accentBgLight: 'bg-sky-950/40',
    accentBgSubtle: 'bg-sky-950/30',
    accentBorder: 'border-sky-800',
    accentBorderLight: 'border-sky-900',
    accentRing: 'border-sky-800',
    accentRingLight: 'border-sky-800/40',
    glowBlur1: 'bg-sky-400',
    glowBlur2: 'bg-sky-300',
    cardHoverShadow: 'hover:shadow-[0_20px_50px_-12px_rgba(14,165,233,0.4)] hover:border-sky-800',
    selection: 'selection:bg-sky-800 selection:text-sky-50',
    heroBg: 'bg-sky-950/40',
  }
};
