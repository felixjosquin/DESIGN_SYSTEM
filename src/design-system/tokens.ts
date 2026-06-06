/**
 * Design tokens — source de vérité typée du design system.
 *
 * Les couleurs sont rendues à l'exécution via des variables CSS (NativeWind),
 * définies dans `src/components/ui/gluestack-ui-provider/config.ts` (modes light/dark)
 * et exposées en classes Tailwind par `tailwind.config.js`.
 *
 * Ce fichier sert de catalogue typé : noms de rôles sémantiques, échelle de la
 * marque, espacements, rayons et typographie — pour un usage hors-Tailwind
 * (StyleSheet, props dynamiques) et comme documentation centrale.
 */

/** Échelle complète d'une couleur (compatible gluestack-ui). */
export type Shade =
  | 0
  | 50
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 950;

/** Rôles de couleur sémantiques disponibles en classes Tailwind (`bg-*`, `text-*`, …). */
export const colorRoles = [
  'primary',
  'secondary',
  'tertiary',
  'typography',
  'outline',
  'background',
  'error',
  'success',
  'warning',
  'info',
] as const;

export type ColorRole = (typeof colorRoles)[number];

/**
 * Palette de marque (Rose / Corail) — valeurs hex de référence (mode light).
 * En mode dark, l'échelle est inversée par le provider (cf. config.ts).
 */
export const brand: Record<Shade, string> = {
  0: '#FFF5F6',
  50: '#FFF1F2',
  100: '#FFE4E6',
  200: '#FECDD3',
  300: '#FDA4AF',
  400: '#FB7185',
  500: '#F43F5E',
  600: '#E11D48',
  700: '#BE123C',
  800: '#9F1239',
  900: '#881337',
  950: '#4C0519',
};

/** Échelle d'espacement (en points / px logiques RN). */
export const spacing = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  '4xl': 64,
} as const;

export type SpacingToken = keyof typeof spacing;

/** Rayons d'arrondi. */
export const radii = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

export type RadiusToken = keyof typeof radii;

/** Tailles de police (alignées sur l'échelle gluestack `size` des composants Text/Heading). */
export const fontSize = {
  '2xs': 10,
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
} as const;

export type FontSizeToken = keyof typeof fontSize;

/** Graisses de police. */
export const fontWeight = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

export type FontWeightToken = keyof typeof fontWeight;

export const tokens = {
  colorRoles,
  brand,
  spacing,
  radii,
  fontSize,
  fontWeight,
} as const;

export default tokens;
