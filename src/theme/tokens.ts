/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss() turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-site...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * "Simple Clean" style: a clean white layout with ONE accent colour.
 * - `tokens.colors` holds the neutral base (white, greys, text, borders).
 * - COLOR_PRESETS hold the accent colour set. Pick one in site.json `theme.colorPreset`
 *   (teal | saffron | indigo). A preset overrides only the accent-related variables.
 * - Fonts: site.json `theme.fontPairing` (see ./fonts.ts).
 *
 * Colours use OKLCH. Keep foreground/background pairs at WCAG AA contrast (4.5:1).
 */
import type { ColorPresetName } from "./presets";

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  /** Brand highlight used for eyebrows, stars, small accents. */
  highlight: string;
  /** Subtle tinted surface for alternating sections. */
  surface: string;
  /** WhatsApp button background + text/icon colour (keep 4.5:1 contrast: white text sits on it). */
  whatsapp: string;
  "whatsapp-foreground": string;
};

/** The accent-related variables a colour preset sets. */
type AccentKeys =
  | "primary"
  | "primary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "surface";

export type ColorPreset = {
  light: Pick<ColorScale, AccentKeys>;
  dark: Pick<ColorScale, AccentKeys>;
  og: Tokens["og"];
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    unit: string;
    section: string;
    sectionSm: string;
    container: string;
    gutter: string;
    header: string;
  };
  /** Social share image colours (hex/rgb only: the OG renderer has no oklch support). */
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(1 0 0)",
      foreground: "oklch(0.21 0.025 250)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.21 0.025 250)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.21 0.025 250)",
      primary: "oklch(0.45 0.12 185)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.96 0.01 200)",
      "secondary-foreground": "oklch(0.27 0.04 200)",
      muted: "oklch(0.965 0.005 220)",
      "muted-foreground": "oklch(0.45 0.025 250)",
      accent: "oklch(0.95 0.025 185)",
      "accent-foreground": "oklch(0.25 0.05 185)",
      destructive: "oklch(0.55 0.21 27)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.5 0.13 155)",
      border: "oklch(0.91 0.008 220)",
      input: "oklch(0.88 0.01 220)",
      ring: "oklch(0.5 0.12 185)",
      highlight: "oklch(0.45 0.12 185)",
      surface: "oklch(0.977 0.006 185)",
      whatsapp: "oklch(0.48 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.17 0.02 220)",
      foreground: "oklch(0.96 0.005 220)",
      card: "oklch(0.21 0.022 220)",
      "card-foreground": "oklch(0.96 0.005 220)",
      popover: "oklch(0.21 0.022 220)",
      "popover-foreground": "oklch(0.96 0.005 220)",
      primary: "oklch(0.75 0.12 185)",
      "primary-foreground": "oklch(0.18 0.04 185)",
      secondary: "oklch(0.27 0.025 220)",
      "secondary-foreground": "oklch(0.96 0.005 220)",
      muted: "oklch(0.25 0.02 220)",
      "muted-foreground": "oklch(0.75 0.02 220)",
      accent: "oklch(0.29 0.035 185)",
      "accent-foreground": "oklch(0.96 0.005 220)",
      destructive: "oklch(0.7 0.19 22)",
      "destructive-foreground": "oklch(0.2 0.04 220)",
      success: "oklch(0.72 0.15 155)",
      border: "oklch(1 0 0 / 0.1)",
      input: "oklch(1 0 0 / 0.16)",
      ring: "oklch(0.75 0.12 185)",
      highlight: "oklch(0.78 0.11 185)",
      surface: "oklch(0.2 0.02 220)",
      whatsapp: "oklch(0.48 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "0.75rem",
  shadow: {
    light: {
      sm: "0 1px 2px 0 oklch(0.21 0.025 250 / 0.06)",
      md: "0 4px 12px -2px oklch(0.21 0.025 250 / 0.08), 0 2px 4px -2px oklch(0.21 0.025 250 / 0.05)",
      lg: "0 16px 40px -8px oklch(0.21 0.025 250 / 0.14), 0 4px 8px -4px oklch(0.21 0.025 250 / 0.06)",
    },
    dark: {
      sm: "0 1px 2px 0 oklch(0 0 0 / 0.3)",
      md: "0 4px 12px -2px oklch(0 0 0 / 0.4)",
      lg: "0 16px 40px -8px oklch(0 0 0 / 0.5)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(3.25rem, 7vw, 5.5rem)",
    sectionSm: "clamp(2.25rem, 5vw, 3.75rem)",
    container: "76rem",
    gutter: "clamp(1rem, 4vw, 2rem)",
    header: "4rem",
  },
  og: { from: "#0f766e", to: "#0d9488", text: "#ffffff" },
  motion: {
    durationFast: "150ms",
    durationBase: "300ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

/**
 * Accent colour presets. One accent per site ("Simple Clean").
 * - teal:    civic teal. NGOs, community organisations, social welfare, animal shelters.
 * - saffron: warm saffron. Temples, spiritual centres, cultural associations, religious events.
 * - indigo:  heritage indigo. Educational trusts, museums, foundations, exhibition organisers.
 */
export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  teal: {
    light: {
      primary: "oklch(0.45 0.12 185)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.025 185)",
      "accent-foreground": "oklch(0.25 0.05 185)",
      ring: "oklch(0.5 0.12 185)",
      highlight: "oklch(0.45 0.12 185)",
      surface: "oklch(0.977 0.006 185)",
    },
    dark: {
      primary: "oklch(0.75 0.12 185)",
      "primary-foreground": "oklch(0.18 0.04 185)",
      accent: "oklch(0.29 0.035 185)",
      "accent-foreground": "oklch(0.96 0.005 220)",
      ring: "oklch(0.75 0.12 185)",
      highlight: "oklch(0.78 0.11 185)",
      surface: "oklch(0.2 0.02 220)",
    },
    og: { from: "#0f766e", to: "#0d9488", text: "#ffffff" },
  },
  saffron: {
    light: {
      primary: "oklch(0.50 0.17 42)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.96 0.03 55)",
      "accent-foreground": "oklch(0.3 0.08 42)",
      ring: "oklch(0.55 0.17 42)",
      highlight: "oklch(0.48 0.16 42)",
      surface: "oklch(0.98 0.01 65)",
    },
    dark: {
      primary: "oklch(0.78 0.14 55)",
      "primary-foreground": "oklch(0.2 0.05 42)",
      accent: "oklch(0.3 0.04 48)",
      "accent-foreground": "oklch(0.96 0.01 55)",
      ring: "oklch(0.78 0.14 55)",
      highlight: "oklch(0.8 0.13 55)",
      surface: "oklch(0.21 0.02 48)",
    },
    og: { from: "#9a3412", to: "#c2410c", text: "#ffffff" },
  },
  indigo: {
    light: {
      primary: "oklch(0.45 0.16 265)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.025 265)",
      "accent-foreground": "oklch(0.26 0.06 265)",
      ring: "oklch(0.52 0.16 265)",
      highlight: "oklch(0.45 0.16 265)",
      surface: "oklch(0.977 0.007 265)",
    },
    dark: {
      primary: "oklch(0.75 0.13 265)",
      "primary-foreground": "oklch(0.19 0.04 265)",
      accent: "oklch(0.29 0.035 265)",
      "accent-foreground": "oklch(0.96 0.005 265)",
      ring: "oklch(0.75 0.13 265)",
      highlight: "oklch(0.78 0.12 265)",
      surface: "oklch(0.2 0.022 265)",
    },
    og: { from: "#312e81", to: "#4338ca", text: "#ffffff" },
  },
};

/** Base tokens with a colour preset applied. */
export function withPreset(preset: ColorPresetName, t: Tokens = tokens): Tokens {
  const p = COLOR_PRESETS[preset];
  return {
    ...t,
    colors: { light: { ...t.colors.light, ...p.light }, dark: { ...t.colors.dark, ...p.dark } },
    og: p.og,
  };
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Serialise tokens (with a colour preset) to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(preset: ColorPresetName, base: Tokens = tokens): string {
  const t = withPreset(preset, base);
  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...t.colors.light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...t.colors.dark, ...shadows(t.shadow.dark) })}}`
  );
}
